import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  // Retired public seed endpoint: never expose known administrator credentials.
  return new Response(JSON.stringify({error:'A configuração inicial deve ser realizada pelo administrador na Lovable Cloud.'}),{status:403,headers:{...corsHeaders,'Content-Type':'application/json'}});
});
