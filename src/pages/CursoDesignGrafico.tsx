import { Palette } from "lucide-react";
import CourseDetail, { type CoursePageData } from "./CourseDetail";
import page04Design from "@/assets/page04-design.webp";

const course: CoursePageData = {
  videoKey: "design",
  route: "/cursos/design-grafico",
  num: "02",
  tag: "Criatividade",
  title: "Design Gráfico",
  highlight: "Gráfico",
  tagline:
    "Aprenda a criar artes que chamam atenção: do primeiro traço digital à identidade visual completa de uma marca, com projetos reais em cada etapa.",
  intro:
    "Design é comunicação visual — e aqui você aprende fazendo. Edição de imagens, motion design, vídeo e design para interfaces digitais: você domina as ferramentas do mercado criativo e desenvolve identidades visuais profissionais do conceito à entrega, até montar um portfólio com a sua cara.",
  chips: ["A partir de 14 anos", "Ferramentas do mercado", "Portfólio profissional"],
  Icon: Palette,
  fallbackImage: page04Design,
  imageAlt: "Arte digital e design gráfico",
  loadHqImage: () => import("@/assets/page04-design-hq"),
  levels: [
    {
      title: "Olhar de designer",
      mission: "Treinar o olhar: entender cor, composição e tipografia para suas artes pararem de ser “só bonitinhas” e começarem a comunicar.",
      xp: "+100 XP",
      points: [
        "Fundamentos de cor e composição",
        "Tipografia que combina com a mensagem",
        "Referências visuais e direção de arte",
      ],
    },
    {
      title: "Photoshop e Illustrator",
      mission: "Dominar as duas ferramentas base do mercado: editar imagens e criar vetores escaláveis.",
      xp: "+250 XP",
      points: [
        "Tratamento, composição e artes digitais no Photoshop",
        "Logotipos, ícones e ilustrações no Illustrator",
        "Artes para Instagram e redes sociais",
      ],
    },
    {
      title: "Vídeo e motion design",
      mission: "Fazer sua arte se mexer: editar vídeos e criar animações que prendem a atenção.",
      xp: "+400 XP",
      points: [
        "Edição de vídeo no Premiere: cortes, transições e áudio",
        "Animações e vinhetas no After Effects",
        "Conteúdo para redes sociais e divulgação",
      ],
    },
    {
      title: "Boss final: identidade + portfólio",
      mission: "Criar uma identidade visual completa, interfaces no Figma e organizar tudo num portfólio profissional.",
      xp: "+600 XP · Conquista desbloqueada",
      points: [
        "Identidade visual do conceito à entrega",
        "Layouts e protótipos de interfaces no Figma (UX/UI)",
        "Portfólio organizado para mostrar seu trabalho",
      ],
    },
  ],
  projects: [
    { title: "Artes para redes sociais", desc: "Posts e peças que chamam atenção no feed, com composição, cor e tipografia pensadas." },
    { title: "Logotipo e identidade visual", desc: "Uma marca completa criada por você: símbolo, cores, fontes e aplicações." },
    { title: "Ilustração digital", desc: "Arte autoral com seu estilo, do rascunho à finalização nas ferramentas digitais." },
    { title: "Vídeo editado por você", desc: "Cortes, transições e trilha organizados em um vídeo pronto para publicar." },
    { title: "Animação em motion design", desc: "Vinheta ou peça animada que faz sua arte ganhar movimento e vida." },
    { title: "Portfólio profissional", desc: "Seus melhores projetos reunidos e apresentados como um designer de verdade." },
  ],
  audience: [
    "Quem gosta de desenhar, criar e mexer com imagens",
    "Jovens a partir de 14 anos que querem uma profissão criativa",
    "Quem quer fazer artes para redes sociais, marcas ou o próprio negócio",
    "Quem sonha em trabalhar com design, vídeo ou interfaces digitais",
  ],
  how: [
    { title: "Descubra", desc: "Fundamentos visuais com exemplos reais e linguagem simples, sem teoria chata." },
    { title: "Pratique", desc: "Exercícios guiados nas ferramentas em toda aula, com feedback do professor." },
    { title: "Crie", desc: "Transforme o aprendizado em peças suas: artes, marcas, vídeos e interfaces." },
    { title: "Apresente", desc: "Monte seu portfólio, mostre o resultado e celebre com a comunidade Slime Code." },
  ],
  toolsHeading: "Ferramentas que você vai desbloquear",
  tools: [
    {
      name: "Photoshop",
      desc: "Software essencial de edição e manipulação de imagens: artes digitais, tratamento de fotos, composição visual e materiais gráficos profissionais.",
    },
    {
      name: "Illustrator",
      desc: "Criação vetorial para logotipos, identidades visuais, ilustrações e ícones escaláveis, com alta qualidade em qualquer tamanho.",
    },
    {
      name: "Premiere",
      desc: "Edição de vídeo para conteúdos audiovisuais: cortes, transições, ajustes de áudio e montagem para redes sociais e divulgação.",
    },
    {
      name: "After Effects",
      desc: "Motion design e efeitos visuais: animações, vinhetas, introduções e elementos animados que dão vida às suas peças.",
    },
    {
      name: "Figma",
      desc: "Design colaborativo focado em UX/UI: layouts, protótipos e interfaces digitais de forma rápida e profissional.",
    },
    {
      name: "Blender",
      desc: "Criação 3D para modelagem, texturização e animação, ampliando suas possibilidades criativas com objetos e cenários tridimensionais.",
    },
  ],
  faq: [
    ["Preciso saber desenhar para começar?", "Não. O curso ensina os fundamentos e as ferramentas passo a passo. Desenhar ajuda, mas o que você desenvolve aqui é o olhar de designer e a técnica digital."],
    ["Para quem é o curso?", "Para jovens a partir de 14 anos e adultos que querem criar artes, marcas, vídeos e interfaces — seja por hobby, para o próprio negócio ou como profissão."],
    ["Vou montar um portfólio?", "Sim. A jornada é feita de projetos e termina com seu portfólio organizado para mostrar seu trabalho."],
    ["Como faço para me inscrever?", "Fale com a Slime Code pelo contato da página inicial. A equipe passa as informações de turmas e os próximos passos, sem compromisso."],
  ],
};

export default function CursoDesignGrafico() {
  return <CourseDetail course={course} />;
}
