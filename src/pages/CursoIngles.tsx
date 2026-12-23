import { BookOpen } from "lucide-react";
import CourseDetail, { type CoursePageData } from "./CourseDetail";
import page04English from "@/assets/page04-english.webp";

const course: CoursePageData = {
  videoKey: "ingles",
  route: "/cursos/ingles",
  num: "04",
  tag: "Conversação",
  title: "Inglês",
  highlight: "Inglês",
  tagline:
    "Inglês para falar de verdade — inclusive o vocabulário dos games e da tecnologia que você já usa todo dia, sem decoreba e sem travar.",
  intro:
    "Um curso pensado para destravar a fala: situações reais, temas que você curte e prática constante. Ideal para quem joga, assiste e quer finalmente entender e participar das conversas em inglês, com gramática aplicada ao uso — nada de decorar regra sem saber para que serve.",
  chips: ["Conversação desde a 1ª aula", "Vocabulário de games", "Sem decoreba"],
  Icon: BookOpen,
  fallbackImage: page04English,
  imageAlt: "Ilustração criativa Slime Code",
  loadHqImage: () => import("@/assets/page04-english-hq"),
  levels: [
    {
      title: "Primeiras palavras, primeiras frases",
      mission: "Se apresentar, cumprimentar e montar suas primeiras frases completas em inglês.",
      xp: "+100 XP",
      points: [
        "Apresentações e conversas do dia a dia",
        "Vocabulário essencial sem decoreba",
        "Pronúncia guiada desde o começo",
      ],
    },
    {
      title: "Inglês dos games e da tecnologia",
      mission: "Entender o que você já vê nos jogos, vídeos e aplicativos — e começar a responder.",
      xp: "+250 XP",
      points: [
        "Vocabulário de games e tecnologia",
        "Compreensão de vídeos, músicas e streams",
        "Frases úteis para jogar e conversar online",
      ],
    },
    {
      title: "Conversação sem travar",
      mission: "Manter conversas de verdade sobre temas que você curte, com confiança crescente.",
      xp: "+400 XP",
      points: [
        "Conversação prática e guiada em toda aula",
        "Gramática aplicada, sempre dentro da conversa",
        "Estratégias para não travar quando falta uma palavra",
      ],
    },
    {
      title: "Boss final: inglês para a vida",
      mission: "Usar o inglês para estudo, trabalho e diversão com autonomia e confiança.",
      xp: "+600 XP · Conquista desbloqueada",
      points: [
        "Inglês para estudo e trabalho",
        "Leitura e escuta com muito mais facilidade",
        "Confiança para falar sem medo de errar",
      ],
    },
  ],
  projects: [
    { title: "Sua apresentação em inglês", desc: "Falar de você, do que gosta e dos seus planos — tudo em inglês, desde o início." },
    { title: "Diálogo de game", desc: "Conversas como as dos jogos que você joga, entendendo e respondendo na hora." },
    { title: "Entendendo um vídeo real", desc: "Assistir a um vídeo em inglês e captar a ideia principal sem depender só da legenda." },
    { title: "Conversa completa guiada", desc: "Uma conversa inteira sobre um tema que você curte, do começo ao fim." },
    { title: "Vocabulário do seu mundo", desc: "As palavras de games, tecnologia e do seu dia a dia dominadas de verdade." },
    { title: "Confiança para falar", desc: "O projeto mais importante: perder o medo e começar a se comunicar em inglês." },
  ],
  audience: [
    "Quem joga e quer entender o inglês dos games",
    "Quem já estudou inglês mas trava na hora de falar",
    "Estudantes que querem ir bem na escola e além dela",
    "Quem quer inglês para trabalho, viagens e oportunidades",
  ],
  how: [
    { title: "Descubra", desc: "Palavras e frases novas sempre dentro de situações reais e temas que você curte." },
    { title: "Pratique", desc: "Conversação guiada em toda aula, com correção leve e incentivo constante." },
    { title: "Crie", desc: "Diálogos, apresentações e situações suas, usando o inglês de verdade." },
    { title: "Apresente", desc: "Mostre sua evolução falando — e celebre cada conversa destravada." },
  ],
  toolsHeading: "Habilidades que você vai desbloquear",
  tools: [
    {
      name: "Conversação",
      desc: "Falar desde a primeira aula, com prática guiada e temas do seu interesse, para a fala virar hábito e não prova.",
    },
    {
      name: "Vocabulário de games",
      desc: "As palavras e expressões dos jogos e da tecnologia que você já encontra todo dia, agora entendidas de verdade.",
    },
    {
      name: "Compreensão",
      desc: "Entender vídeos, músicas, streams e conversas com cada vez menos dependência de legenda.",
    },
    {
      name: "Gramática aplicada",
      desc: "As regras aparecem dentro da conversa, quando fazem sentido — sem decoreba e sem medo de errar.",
    },
    {
      name: "Pronúncia",
      desc: "Treino de sons e ritmo para você ser entendido com clareza e falar com mais confiança.",
    },
    {
      name: "Inglês para o futuro",
      desc: "Base para estudo, trabalho e oportunidades: o inglês como ferramenta para ir mais longe.",
    },
  ],
  faq: [
    ["Sou totalmente iniciante. Consigo acompanhar?", "Consegue. O curso começa das primeiras palavras e frases, com prática guiada e ritmo pensado para quem está do zero."],
    ["Já estudei inglês, mas não falo. Serve para mim?", "Serve muito: o foco é destravar a fala com conversação constante e temas que você curte, em vez de só repetir regra gramatical."],
    ["O curso usa games mesmo?", "Usa o vocabulário e as situações dos games e da tecnologia como ponte para aprender — é o inglês que você já encontra todo dia, finalmente entendido."],
    ["Como faço para me inscrever?", "Fale com a Slime Code pelo contato da página inicial. A equipe passa as informações de turmas e os próximos passos, sem compromisso."],
  ],
};

export default function CursoIngles() {
  return <CourseDetail course={course} />;
}
