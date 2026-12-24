// Réplica automática (dual-write por reconciliação) das tabelas da
// Game House/Lan House para o Supabase próprio da Slime Code
// (projeto SlimeCodeAcademy), enquanto o site ainda roda no Lovable Cloud.
//
// Como funciona: periodicamente lê as tabelas lan_* da origem (chave
// pública, mesmas policies já usadas pelo app) e faz upsert no destino,
// removendo no destino IDs que não existem mais na origem. Falhas são
// silenciosas: o funcionamento atual nunca depende da réplica.
//
// Limites: usuários de autenticação/senhas e tabelas do Academy com
// FK para auth.users (profiles, user_roles) NÃO são replicados aqui;
// isso só se resolve na virada definitiva do site para o Supabase
// próprio, com recriação/redefinição dos logins.
import { createClient } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

const REPLICA_URL = import.meta.env.VITE_REPLICA_SUPABASE_URL as string | undefined;
const REPLICA_KEY = import.meta.env.VITE_REPLICA_SUPABASE_PUBLISHABLE_KEY as string | undefined;

const REPLICA_TABLES = [
  'lan_clientes',
  'lan_computers',
  'lan_matriculas',
  'lan_time_transactions',
] as const;

const PAGE = 500;
let lastRun = 0;
let running = false;

type Row = Record<string, unknown> & { id: string };

async function fetchAll(
  client: ReturnType<typeof createClient>,
  table: string,
): Promise<Row[] | null> {
  const rows: Row[] = [];
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await client
      .from(table)
      .select('*')
      .order('id', { ascending: true })
      .range(offset, offset + PAGE - 1);
    if (error) return null;
    rows.push(...((data ?? []) as Row[]));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

export async function syncReplicaOnce(force = false): Promise<void> {
  if (!REPLICA_URL || !REPLICA_KEY || running) return;
  const now = Date.now();
  if (!force && now - lastRun < 5 * 60 * 1000) return;
  running = true;
  lastRun = now;
  try {
    const replica = createClient(REPLICA_URL, REPLICA_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    for (const table of REPLICA_TABLES) {
      const originRows = await fetchAll(supabase as never, table);
      if (!originRows) continue;
      for (let i = 0; i < originRows.length; i += PAGE) {
        const chunk = originRows.slice(i, i + PAGE);
        const { error } = await replica.from(table).upsert(chunk as never, { onConflict: 'id' });
        if (error) break;
      }
      const replicaRows = await fetchAll(replica as never, table);
      if (!replicaRows) continue;
      const originIds = new Set(originRows.map((r) => r.id));
      const stale = replicaRows.filter((r) => !originIds.has(r.id)).map((r) => r.id);
      for (let i = 0; i < stale.length; i += PAGE) {
        await replica.from(table).delete().in('id', stale.slice(i, i + PAGE));
      }
    }
  } catch {
    // Réplica é best-effort: nunca quebra o app.
  } finally {
    running = false;
  }
}

export function startReplicaSync(): () => void {
  void syncReplicaOnce(true);
  const timer = setInterval(() => void syncReplicaOnce(), 5 * 60 * 1000);
  return () => clearInterval(timer);
}
