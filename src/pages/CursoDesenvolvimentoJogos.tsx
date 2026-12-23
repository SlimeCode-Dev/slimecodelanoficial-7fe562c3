import { Gamepad2 } from "lucide-react";
import CourseDetail, { type CoursePageData } from "./CourseDetail";
import page04Games from "@/assets/page04-games.webp";

const course: CoursePageData = {
  videoKey: "jogos",
  route: "/cursos/desenvolvimento-de-jogos",
  num: "01",
  tag: "Mais procurado",
  title: "Desenvolvimento de Jogos",
  highlight: "Jogos",
  tagline:
    "Saia do “eu jogo” para o “eu criei esse jogo”: lógica, programação e construção completa do seu primeiro game, passo a passo e sem precisar saber nada antes.",
  intro:
    "Crie seus jogos do zero ao avançado! Você aprende lógica de programação criando seus próprios jogos 2D e 3D, com projetos reais a cada etapa e uma experiência prática que une diversão e tecnologia. Em vez de só assistir, você programa as regras, monta as fases e termina com um projeto seu, pronto para mostrar e continuar evoluindo.",
  chips: ["A partir de 10 anos", "Do zero, sem experiência", "Projeto final jogável"],
  Icon: Gamepad2,
  fallbackImage: page04Games,
  imageAlt: "Projeto de desenvolvimento de jogos em computador",
  loadHqImage: () => import("@/assets/page04-games-hq"),
  levels: [
    {
      title: "Primeiros passos no Construct",
      mission: "Entender como um jogo funciona por dentro e criar suas primeiras mecânicas sem travar em código.",
      xp: "+100 XP",
      points: [
        "Lógica visual para iniciantes, de forma intuitiva",
        "Personagens, fases, inimigos e sistema de pontos",
        "Eventos e regras do jogo funcionando de verdade",
      ],
    },
    {
      title: "Programação de verdade na Unity",
      mission: "Subir para uma engine profissional e programar sistemas completos de jogos 2D e 3D.",
      xp: "+250 XP",
      points: [
        "Programação aplicada a jogos, com linguagem simples",
        "Física, iluminação e interações entre objetos",
        "Sistemas mais avançados, como os do mercado de games",
      ],
    },
    {
      title: "Arte e mundo do jogo",
      mission: "Dar cara ao seu jogo: modelar, texturizar e animar personagens e cenários.",
      xp: "+400 XP",
      points: [
        "Modelagem e texturização 3D no Blender",
        "Animação de personagens e cenários",
        "Texturas e interfaces criadas no Photoshop",
      ],
    },
    {
      title: "Boss final: seu jogo publicado",
      mission: "Juntar tudo em um projeto completo, testar, ajustar e apresentar seu jogo para o mundo.",
      xp: "+600 XP · Conquista desbloqueada",
      points: [
        "Testes, ajustes e polimento do projeto",
        "Interfaces claras e divertidas (UX/UI)",
        "Projeto final jogável para o portfólio",
      ],
    },
  ],
  projects: [
    { title: "Seu primeiro jogo 2D", desc: "Um game completo com fases, desafios e pontuação, criado por você desde a primeira mecânica." },
    { title: "Jogo 3D na Unity", desc: "Um projeto com programação, física e interações, usando a mesma engine de estúdios profissionais." },
    { title: "Personagem 3D animado", desc: "Modelagem, textura e animação de um personagem seu no Blender, pronto para entrar no jogo." },
    { title: "Telas e interfaces do jogo", desc: "Menus, HUD e artes do jogo desenhadas por você, pensando em quem vai jogar." },
    { title: "Portfólio de criador", desc: "Seus projetos organizados para mostrar para amigos, família e futuras oportunidades." },
    { title: "Projeto final apresentável", desc: "O jogo completo da sua jornada: jogável, testado e pronto para continuar evoluindo." },
  ],
  audience: [
    "Quem ama jogar e quer entender como os jogos são feitos",
    "Quem está começando do zero e nunca programou",
    "Crianças e jovens a partir de 10 anos curiosos por tecnologia",
    "Quem quer criar um portfólio e pensar em carreira em games",
  ],
  how: [
    { title: "Descubra", desc: "Fundamentos com exemplos visuais, linguagem simples e desafios curtos que prendem a atenção." },
    { title: "Pratique", desc: "Exercícios guiados e mini-projetos em toda aula, com feedback do professor enquanto você cria." },
    { title: "Crie", desc: "Transforme o que aprendeu em um jogo seu: mecânicas, fases, arte e som funcionando juntos." },
    { title: "Apresente", desc: "Mostre o resultado, monte seu portfólio e celebre a conquista com a comunidade Slime Code." },
  ],
  toolsHeading: "Ferramentas que você vai desbloquear",
  tools: [
    {
      name: "Construct",
      desc: "Engine de jogos 2D baseada em lógica visual. Ideal para iniciantes: você compreende mecânicas, eventos e regras do jogo de forma intuitiva, sem precisar começar programando em código.",
    },
    {
      name: "Unity",
      desc: "Engine profissional para jogos 2D e 3D. Permite criar sistemas mais avançados, com programação, física, iluminação e interações — é amplamente utilizada no mercado de games.",
    },
    {
      name: "Blender",
      desc: "Software de criação 3D para modelagem, texturização e animação de personagens, objetos e cenários, unindo arte e tecnologia no seu jogo.",
    },
    {
      name: "Photoshop",
      desc: "Edição e criação de imagens para desenvolver texturas, artes conceituais, interfaces e os ajustes visuais dos elementos do jogo.",
    },
    {
      name: "UX / UI",
      desc: "Conceitos de experiência do usuário e interface, para seu jogo ter telas intuitivas, funcionais e uma navegação clara para quem joga.",
    },
  ],
  faq: [
    ["Preciso saber programar para começar?", "Não. O curso começa pela lógica visual, passo a passo, pensado para quem está do zero. A programação entra aos poucos, sempre aplicada ao jogo que você está criando."],
    ["Para quem é o curso?", "Para crianças e jovens a partir de 10 anos (e adultos curiosos) que amam games e querem passar de jogador a criador."],
    ["Vou sair com um jogo pronto?", "A jornada é construída em projetos: você cria jogos ao longo do curso e termina com um projeto final jogável para mostrar e continuar evoluindo."],
    ["Como faço para me inscrever?", "Fale com a Slime Code pelo contato da página inicial. A equipe passa as informações de turmas e os próximos passos, sem compromisso."],
  ],
};

export default function CursoDesenvolvimentoJogos() {
  return <CourseDetail course={course} />;
}
