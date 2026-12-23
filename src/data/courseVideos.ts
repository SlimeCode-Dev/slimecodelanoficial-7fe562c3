/* =====================================================================
   VÍDEOS DOS CURSOS (YouTube) — edite aqui quando gravar os vídeos.
   Cole o ID do vídeo (ex.: "dQw4w9WgXcQ") ou o link completo do YouTube
   entre as aspas de cada curso. Enquanto estiver vazio (""), o botão de
   play mostra "Vídeo em breve". Não precisa mexer em nenhum outro lugar:
   a página inicial e as páginas de cada curso usam esta mesma lista.
   ===================================================================== */
export const COURSE_YOUTUBE_IDS: Record<string, string> = {
  jogos: "",        // Desenvolvimento de Jogos
  design: "",       // Design Gráfico
  informatica: "",  // Informática Básica
  ingles: "",       // Inglês
  trilha: "",       // Trilha Jogos + Design (vídeo da seção "crie o jogo inteiro")
};

export function youtubeEmbedUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const match = v.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  const id = match ? match[1] : (/^[\w-]{6,}$/.test(v) ? v : null);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
}
