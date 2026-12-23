import { Monitor } from "lucide-react";
import CourseDetail, { type CoursePageData } from "./CourseDetail";
import page04Computing from "@/assets/page04-computing.webp";

const course: CoursePageData = {
  videoKey: "informatica",
  route: "/cursos/informatica-basica",
  num: "03",
  tag: "Para começar",
  title: "Informática Básica",
  highlight: "Básica",
  tagline:
    "Computador sem medo: domine o essencial para estudar, trabalhar e se virar no mundo digital com confiança, mesmo começando do zero absoluto.",
  intro:
    "Para quem está começando do zero ou quer parar de travar no básico. Você aprende a usar o computador, navegar com segurança e produzir documentos, planilhas e apresentações com autonomia — tudo com linguagem simples, prática guiada e sem vergonha de perguntar.",
  chips: ["Do zero absoluto", "Sem medo de errar", "Para estudo e trabalho"],
  Icon: Monitor,
  fallbackImage: page04Computing,
  imageAlt: "Ferramentas e tecnologia em ambiente digital",
  loadHqImage: () => import("@/assets/page04-computing-hq"),
  levels: [
    {
      title: "Conhecendo o computador",
      mission: "Perder o medo da máquina: ligar, usar mouse e teclado, abrir programas e organizar seus arquivos.",
      xp: "+100 XP",
      points: [
        "Uso do computador no dia a dia, sem travar",
        "Pastas e arquivos organizados do seu jeito",
        "Atalhos que economizam tempo",
      ],
    },
    {
      title: "Internet com segurança",
      mission: "Navegar, pesquisar e se comunicar online sabendo se proteger de golpes e armadilhas.",
      xp: "+250 XP",
      points: [
        "Pesquisas que encontram o que você precisa",
        "E-mail e ferramentas de comunicação",
        "Senhas e segurança digital sem complicação",
      ],
    },
    {
      title: "Documentos e planilhas",
      mission: "Produzir textos bem formatados e planilhas que organizam contas, listas e informações.",
      xp: "+400 XP",
      points: [
        "Documentos de texto profissionais",
        "Planilhas com contas automáticas",
        "Organização para estudo e trabalho",
      ],
    },
    {
      title: "Boss final: apresentação completa",
      mission: "Juntar tudo e apresentar um trabalho completo, feito por você do início ao fim.",
      xp: "+600 XP · Conquista desbloqueada",
      points: [
        "Apresentações que impressionam",
        "Ferramentas digitais para estudo e trabalho",
        "Autonomia para se virar no mundo digital",
      ],
    },
  ],
  projects: [
    { title: "Seus arquivos organizados", desc: "Pastas arrumadas e um jeito simples de encontrar tudo no computador sem estresse." },
    { title: "Documento profissional", desc: "Um texto bem formatado, com título, imagens e acabamento de quem sabe o que está fazendo." },
    { title: "Planilha que trabalha por você", desc: "Contas e listas organizadas com fórmulas automáticas, para casa, estudo ou trabalho." },
    { title: "Apresentação de slides", desc: "Uma apresentação clara e bonita para mostrar suas ideias para qualquer pessoa." },
    { title: "Pesquisa completa na internet", desc: "Encontrar, comparar e guardar informações com segurança e critério." },
    { title: "Kit digital do dia a dia", desc: "E-mail, arquivos, documentos e ferramentas essenciais dominados com confiança." },
  ],
  audience: [
    "Quem nunca usou computador ou usa só o celular",
    "Quem trava no básico e quer parar de depender dos outros",
    "Estudantes que precisam entregar trabalhos e apresentações",
    "Quem quer se preparar para o mercado de trabalho",
  ],
  how: [
    { title: "Descubra", desc: "Cada ferramenta apresentada com calma, exemplos do dia a dia e linguagem simples." },
    { title: "Pratique", desc: "Exercícios guiados no computador em toda aula, com o professor do lado." },
    { title: "Crie", desc: "Documentos, planilhas e apresentações reais, úteis para sua vida." },
    { title: "Apresente", desc: "Mostre o que você já consegue fazer sozinho e celebre cada conquista." },
  ],
  toolsHeading: "Ferramentas que você vai desbloquear",
  tools: [
    {
      name: "Computador e arquivos",
      desc: "O básico bem feito: ligar, usar mouse e teclado, abrir programas e manter pastas e arquivos organizados e fáceis de encontrar.",
    },
    {
      name: "Internet e e-mail",
      desc: "Navegar, pesquisar com critério, enviar e receber e-mails e usar as ferramentas de comunicação do dia a dia.",
    },
    {
      name: "Documentos de texto",
      desc: "Criar e formatar textos profissionais: trabalhos, currículos, cartas e documentos com acabamento caprichado.",
    },
    {
      name: "Planilhas",
      desc: "Organizar contas, listas e informações com cálculos automáticos — sem precisar fazer conta na mão.",
    },
    {
      name: "Apresentações",
      desc: "Montar slides claros e bonitos para apresentar ideias na escola, no trabalho ou para clientes.",
    },
    {
      name: "Segurança digital",
      desc: "Senhas fortes, cuidado com golpes e boas práticas para usar a internet sem cair em armadilhas.",
    },
  ],
  faq: [
    ["Nunca usei computador. Consigo acompanhar?", "Consegue. O curso foi pensado para quem está do zero: cada passo é explicado com calma e praticado na aula, sem pressa e sem vergonha de perguntar."],
    ["Para quem é o curso?", "Para crianças, jovens e adultos que querem dominar o essencial do computador para estudar, trabalhar e se virar no mundo digital."],
    ["Preciso ter computador em casa?", "Não é obrigatório para começar: você pratica durante as aulas e aprende o caminho para continuar evoluindo onde tiver acesso."],
    ["Como faço para me inscrever?", "Fale com a Slime Code pelo contato da página inicial. A equipe passa as informações de turmas e os próximos passos, sem compromisso."],
  ],
};

export default function CursoInformaticaBasica() {
  return <CourseDetail course={course} />;
}
