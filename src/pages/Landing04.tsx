import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUp, ArrowUpRight, Check, Code2, Gamepad2, Image as ImageIcon,
  Laptop, Mail, Menu, Monitor, Palette, Play, Plus, Search,
  ChevronDown, Sparkles, Trophy, Users, Video, X, Zap, Instagram, Phone,
  GraduationCap, Brain, BookOpen, Award, MessageCircle,
} from "lucide-react";

import page04English from "@/assets/page04-english.webp";
import page04Design from "@/assets/page04-design.webp";
import page04Games from "@/assets/page04-games.webp";
import page04Computing from "@/assets/page04-computing.webp";
import page04GameHouse from "@/assets/page04-gamehouse.webp";
import page04Logo from "@/assets/page04-logo";

/* =====================================================================
   VÍDEOS DOS CURSOS (YouTube) — edite aqui quando gravar os vídeos.
   Cole o ID do vídeo (ex.: "dQw4w9WgXcQ") ou o link completo do YouTube
   entre as aspas de cada curso. Enquanto estiver vazio (""), o botão de
   play mostra "Vídeo em breve". Não precisa mexer em nenhum outro lugar.
   ===================================================================== */
const COURSE_YOUTUBE_IDS: Record<string, string> = {
  jogos: "",        // Desenvolvimento de Jogos
  design: "",       // Design Gráfico
  informatica: "",  // Informática Básica
  ingles: "",       // Inglês
  trilha: "",       // Trilha Jogos + Design (vídeo da seção "crie o jogo inteiro")
};

function youtubeEmbedUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const match = v.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  const id = match ? match[1] : (/^[\w-]{6,}$/.test(v) ? v : null);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
}

type Course = {
  key: string;
  tag: string;
  num: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  topics: string[];
  detail: string;
  learn: string[];
};

const courses: Course[] = [
  {
    key: "jogos",
    tag: "Mais procurado",
    num: "01",
    title: "Desenvolvimento de Jogos",
    desc: "Saia do “eu jogo” para o “eu criei esse jogo”: lógica, programação e construção completa do seu primeiro game.",
    image: page04Games,
    alt: "Projeto de desenvolvimento de jogos em computador",
    topics: ["Lógica e programação do zero", "Personagens, fases e mecânicas", "Publicação do primeiro jogo"],
    detail: "Uma trilha prática para transformar ideias em jogos jogáveis. Você entende como um jogo funciona por dentro, programa as regras, monta as fases e termina com um projeto seu, pronto para mostrar e continuar evoluindo.",
    learn: ["Pensamento lógico e algoritmos", "Programação aplicada a jogos", "Criação de personagens e cenários", "Fases, desafios e sistema de pontos", "Testes, ajustes e publicação", "Projeto final jogável"],
  },
  {
    key: "design",
    tag: "Criatividade",
    num: "02",
    title: "Design Gráfico",
    desc: "Aprenda a criar artes que chamam atenção: do primeiro traço digital à identidade visual completa de uma marca.",
    image: page04Design,
    alt: "Arte digital e design gráfico",
    topics: ["Identidade visual e logotipos", "Artes para redes sociais", "Ilustração e portfólio"],
    detail: "Design é comunicação visual — e aqui você aprende fazendo. Composição, cores, tipografia e ferramentas digitais aplicadas em peças reais, até montar um portfólio com a sua cara.",
    learn: ["Fundamentos de cor e composição", "Tipografia e identidade visual", "Artes para Instagram e redes sociais", "Ilustração digital", "Edição e tratamento de imagens", "Portfólio profissional"],
  },
  {
    key: "informatica",
    tag: "Para começar",
    num: "03",
    title: "Informática Básica",
    desc: "Computador sem medo: domine o essencial para estudar, trabalhar e se virar no mundo digital com confiança.",
    image: page04Computing,
    alt: "Ferramentas e tecnologia em ambiente digital",
    topics: ["Computador e internet sem medo", "Documentos e planilhas", "Apresentações profissionais"],
    detail: "Para quem está começando do zero ou quer parar de travar no básico. Você aprende a usar o computador, navegar com segurança e produzir documentos, planilhas e apresentações com autonomia.",
    learn: ["Uso do computador e arquivos", "Internet e segurança digital", "Documentos de texto", "Planilhas e organização", "Apresentações que impressionam", "Ferramentas para estudo e trabalho"],
  },
  {
    key: "ingles",
    tag: "Conversação",
    num: "04",
    title: "Inglês",
    desc: "Inglês para falar de verdade — inclusive o vocabulário dos games e da tecnologia que você já usa todo dia.",
    image: page04English,
    alt: "Ilustração criativa Slime Code",
    topics: ["Conversação desde a primeira aula", "Vocabulário de games e tecnologia", "Confiança para falar sem travar"],
    detail: "Um curso pensado para destravar a fala: situações reais, temas que você curte e prática constante. Ideal para quem joga, assiste e quer finalmente entender e participar das conversas em inglês.",
    learn: ["Conversação prática e guiada", "Vocabulário de games e tecnologia", "Compreensão de vídeos e músicas", "Gramática aplicada, sem decoreba", "Pronúncia e confiança", "Inglês para estudo e trabalho"],
  },
];

const faqs = [
  ["Preciso saber programar para começar?", "Não. As trilhas foram pensadas para quem está começando do zero: você aprende os fundamentos passo a passo, com projetos práticos e acompanhamento de mentores desde a primeira aula."],
  ["Para quem são os cursos da Slime Code?", "Para crianças, jovens e adultos que querem entrar no mundo da tecnologia e da criação — seja para criar jogos, trabalhar com design, dominar o computador ou destravar o inglês."],
  ["Posso visitar a Game House sem ser aluno?", "A Game House é o espaço de convivência e diversão da Slime Code fora dos horários de aula. Fale com a equipe para saber como conhecer o espaço e jogar com a galera."],
  ["Como faço para me inscrever?", "Escolha o curso que combina com você e entre em contato com a Slime Code. Nossa equipe passa as informações de turmas e os próximos passos."],
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');
.sc04{--bg:#040604;--bg2:#070b07;--panel:#0b110b;--panel2:#101810;--green:#39ff14;--soft:#8dff57;--muted:#a9bda6;--line:rgba(141,255,87,.16);background:var(--bg);color:#f7fff4;font-family:Archivo,Arial,sans-serif;min-height:100vh;overflow-x:hidden}
.sc04 *{box-sizing:border-box;min-width:0}
.sc04 img{display:block;max-width:100%}
.sc04 a{color:inherit;text-decoration:none}
.sc04 button,.sc04 input{font:inherit}
.sc04 button{cursor:pointer}
.sc04 :focus-visible{outline:2px solid var(--green);outline-offset:4px}
.sc04 .wrap{width:min(1240px,calc(100% - 40px));margin-inline:auto}
.sc04 h1,.sc04 h2,.sc04 .display{font-family:Anton,'Arial Narrow',sans-serif;font-weight:400;letter-spacing:.01em;text-transform:uppercase;line-height:.98;margin:0}
.sc04 h2{font-size:clamp(2.1rem,5vw,3.6rem)}
.sc04 .green{color:var(--green)}
.sc04 .eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--soft);font:700 .72rem/1.5 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
.sc04 .eyebrow:before{content:'';width:9px;height:11px;background:var(--green);border-radius:60% 60% 60% 60%/80% 80% 45% 45%;box-shadow:0 0 14px rgba(57,255,20,.8)}
.sc04 .lead{max-width:62ch;color:var(--muted);font-size:1.05rem;line-height:1.65}
.sc04 section{position:relative;padding:clamp(72px,10vw,124px) 0}
.sc04 .section-head{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:22px;margin-bottom:42px}
.sc04 .section-head .lead{margin:14px 0 0}
.sc04 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:14px 26px;border:0;border-radius:15px;font-size:.96rem;font-weight:800;transition:transform .25s,box-shadow .25s,background .25s}
.sc04 .btn:hover{transform:translateY(-3px)}
.sc04 .btn-green{background:linear-gradient(160deg,var(--soft),var(--green) 55%,#22d80d);color:#04150a;box-shadow:0 10px 34px rgba(57,255,20,.24)}
.sc04 .btn-green:hover{box-shadow:0 18px 44px rgba(57,255,20,.38)}
.sc04 .btn-ghost{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.22);color:#f7fff4}
.sc04 .btn-ghost:hover{border-color:var(--green);color:var(--soft)}
.sc04 .btn-sm{min-height:44px;padding:10px 19px;border-radius:999px;font-size:.9rem}
.sc04-header{position:sticky;top:0;z-index:50;border-bottom:1px solid transparent;transition:background .25s,border-color .25s;background:rgba(4,8,4,.9);backdrop-filter:blur(16px)}
.sc04-nav{display:flex;align-items:center;gap:22px;min-height:72px}
.sc04-brand{display:flex;align-items:center;gap:10px;font-size:1.35rem;font-weight:900;letter-spacing:-.04em;white-space:nowrap}
.sc04-brand b{color:var(--green)}
.sc04-menu{display:flex;align-items:center;gap:5px;margin-left:auto}
.sc04-menu a{padding:11px 13px;border-radius:999px;color:#dcebda;font-size:.9rem;font-weight:700;transition:.2s}
.sc04-menu a:hover{background:rgba(57,255,20,.1);color:var(--soft)}
.sc04-nav-actions{display:flex;align-items:center;gap:10px}
.sc04-icon-btn{display:grid;place-items:center;width:43px;height:43px;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.03);color:white}
.sc04-icon-btn:hover{border-color:var(--green);color:var(--green)}
.sc04-student{padding:12px 19px;border-radius:999px;background:var(--green);color:#04150a;font-size:.86rem;font-weight:900}
.sc04-burger{display:none}
.sc04-searchbar{display:none;border-top:1px solid var(--line);background:rgba(4,8,4,.98)}
.sc04-searchbar.open{display:block}
.sc04-search-inner{display:flex;align-items:center;gap:12px;padding:14px 0}
.sc04-search-inner input{width:100%;min-height:48px;padding:0 16px;border:1px solid var(--line);border-radius:13px;background:var(--panel);color:white;outline:none}
.sc04-search-inner input:focus{border-color:var(--green)}
.sc04-hero{padding:82px 0 0;overflow:hidden;background:radial-gradient(900px 520px at 82% 18%,rgba(57,255,20,.16),transparent 62%),radial-gradient(700px 460px at 4% 70%,rgba(57,255,20,.07),transparent 60%),linear-gradient(180deg,#050805,var(--bg2))}
.sc04-hero-grid{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:40px;align-items:center}
.sc04-hero h1{font-size:clamp(2.8rem,6vw,5.2rem);margin:22px 0 20px}
.sc04-hero h1 .line{display:block}
.sc04-hero h1 .highlight{color:var(--green);text-shadow:0 0 34px rgba(57,255,20,.35)}
.sc04-hero-copy{position:relative;z-index:2}
.sc04-hero .sub{max-width:54ch;margin:0;color:#cfdfca;font-size:clamp(1rem,1.55vw,1.18rem);line-height:1.65}
.sc04-hero-ctas{display:flex;flex-wrap:wrap;gap:13px;margin-top:29px}
.sc04-badges{display:flex;flex-wrap:wrap;gap:10px 20px;margin-top:28px;color:var(--muted);font-size:.88rem;font-weight:700}
.sc04-badges span{display:inline-flex;align-items:center;gap:8px}
.sc04-badges svg{color:var(--green)}
.sc04-mascot{position:relative;justify-self:center;width:min(510px,100%)}
.sc04-mascot:before{content:'';position:absolute;inset:6% -4% 0;background:radial-gradient(closest-side,rgba(57,255,20,.34),transparent 72%);filter:blur(10px)}
.sc04-mascot img{position:relative;width:100%;max-height:590px;object-fit:contain;filter:drop-shadow(0 35px 45px rgba(0,0,0,.6));animation:sc04-float 6s ease-in-out infinite}
@keyframes sc04-float{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-13px) rotate(.6deg)}}
.sc04-chip{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;padding:11px 15px;border:1px solid var(--line);border-radius:15px;background:rgba(8,14,8,.9);backdrop-filter:blur(10px);font-size:.85rem;font-weight:800;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.sc04-chip svg{color:var(--green)}
.sc04-chip small{display:block;color:var(--muted);font-size:.7rem;font-weight:600}
.sc04-chip.a{top:7%;left:-3%}
.sc04-chip.b{right:-3%;bottom:9%}
.sc04-shortcuts{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-top:48px}
.sc04-shortcut{position:relative;display:flex;align-items:center;gap:13px;min-height:112px;padding:18px;border:1px solid var(--line);border-radius:19px;overflow:hidden;background:linear-gradient(110deg,rgba(13,23,13,.96),rgba(8,13,8,.9));color:white;text-align:left;transition:.3s}
.sc04-shortcut:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(57,255,20,.04));pointer-events:none}
.sc04-shortcut:hover{transform:translateY(-5px);border-color:rgba(57,255,20,.6);box-shadow:0 16px 38px rgba(0,0,0,.38)}
.sc04-shortcut-icon{flex:none;display:grid;place-items:center;width:47px;height:47px;border-radius:50%;background:var(--green);color:#04150a;box-shadow:0 0 0 7px rgba(57,255,20,.12)}
.sc04-shortcut strong,.sc04-shortcut small{position:relative;z-index:1;display:block}
.sc04-shortcut strong{font-size:.95rem;line-height:1.2}
.sc04-shortcut small{margin-top:5px;color:#a9bda6;font-size:.75rem;line-height:1.35}
.sc04-marquee{margin-top:58px;overflow:hidden;padding:14px 0;border-block:2px solid var(--green);background:rgba(57,255,20,.04);transform:rotate(-.35deg) scale(1.01)}
.sc04-marquee-track{display:flex;gap:44px;width:max-content;animation:sc04-scroll 28s linear infinite;font:400 1.4rem Anton,sans-serif;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;color:transparent;-webkit-text-stroke:1.1px var(--green)}
.sc04-marquee-track span{display:flex;align-items:center;gap:44px}
.sc04-marquee-track i{color:var(--green);font-style:normal;-webkit-text-stroke:0}
@keyframes sc04-scroll{to{transform:translateX(-50%)}}
.sc04-courses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:23px}
.sc04-course{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--line);border-radius:27px;background:linear-gradient(180deg,var(--panel2),var(--panel));transition:transform .3s,border-color .3s,box-shadow .3s}
.sc04-course:hover{transform:translateY(-6px);border-color:rgba(57,255,20,.55);box-shadow:0 30px 64px rgba(0,0,0,.45),0 0 34px rgba(57,255,20,.1)}
.sc04-course-media{position:relative;aspect-ratio:16/8.3;overflow:hidden}
.sc04-course-media img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
.sc04-course:hover .sc04-course-media img{transform:scale(1.06)}
.sc04-course-media:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 38%,rgba(5,9,5,.92))}
.sc04-tag{position:absolute;z-index:2;top:16px;left:16px;padding:7px 12px;border-radius:999px;background:var(--green);color:#04150a;font:700 .65rem 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase}
.sc04-course-num{position:absolute;z-index:2;right:20px;bottom:4px;color:rgba(255,255,255,.85);font:3rem Anton,sans-serif}
.sc04-course-body{display:flex;flex:1;flex-direction:column;padding:25px 27px 27px}
.sc04-course h3{margin:0 0 9px;font-size:1.45rem;font-weight:900}
.sc04-course p{margin:0;color:var(--muted);line-height:1.6}
.sc04-topics{display:grid;gap:10px;margin:21px 0 24px;padding:0;list-style:none}
.sc04-topics li{display:flex;align-items:flex-start;gap:9px;color:#d9e6d5;font-size:.9rem;line-height:1.45}
.sc04-topics svg{flex:none;color:var(--green);margin-top:2px}
.sc04-course-link{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:auto;padding:13px 0 0;border:0;border-top:1px solid var(--line);background:none;color:var(--soft);font-weight:900;text-align:left}
.sc04-course-link .arrow{display:grid;place-items:center;width:35px;height:35px;border-radius:50%;background:rgba(57,255,20,.12);transition:.2s}
.sc04-course-link:hover .arrow{background:var(--green);color:#04150a;transform:translateX(3px)}
.sc04-empty{display:none;margin-top:20px;color:var(--muted)}
.sc04-method{background:linear-gradient(180deg,#050805,#070d07)}
.sc04-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px}
.sc04-step{position:relative;padding:27px 23px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(160deg,var(--panel2),var(--panel))}
.sc04-step-num{display:grid;place-items:center;width:48px;height:48px;margin-bottom:20px;border-radius:14px;background:var(--green);color:#04150a;box-shadow:0 12px 28px rgba(57,255,20,.24);font:1.25rem Anton,sans-serif}
.sc04-step h3{margin:0 0 9px;font-size:1.2rem;font-weight:900}
.sc04-step p{margin:0;color:var(--muted);line-height:1.6;font-size:.93rem}
.sc04-track{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:55px;align-items:center}
.sc04-track-points{display:grid;gap:16px;margin:28px 0 32px}
.sc04-track-point{display:flex;gap:13px;align-items:flex-start}
.sc04-track-ic{flex:none;display:grid;place-items:center;width:45px;height:45px;border:1px solid var(--line);border-radius:14px;background:rgba(57,255,20,.1);color:var(--green)}
.sc04-track-point strong{display:block;margin:1px 0 3px}
.sc04-track-point span{color:var(--muted);font-size:.92rem;line-height:1.5}
.sc04-mock{position:relative}
.sc04-browser{overflow:hidden;border:1px solid var(--line);border-radius:23px;background:#0a0f0a;box-shadow:0 40px 90px rgba(0,0,0,.55)}
.sc04-browser-bar{display:flex;align-items:center;gap:7px;padding:14px 17px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.02)}
.sc04-browser-bar i{width:10px;height:10px;border-radius:50%;background:#354435}
.sc04-browser-bar i:first-child{background:var(--green)}
.sc04-browser-bar span{margin-left:9px;color:var(--muted);font: .7rem 'JetBrains Mono',monospace}
.sc04-browser img{width:100%;aspect-ratio:16/10;object-fit:cover}
.sc04-code{position:absolute;left:-24px;bottom:-24px;padding:16px 18px;border:1px solid rgba(57,255,20,.4);border-radius:16px;background:rgba(6,12,6,.96);box-shadow:0 25px 55px rgba(0,0,0,.55);font: .75rem/1.75 'JetBrains Mono',monospace}
.sc04-code .k{color:var(--green)}.sc04-code .s{color:#ffe98a}.sc04-code .c{color:#789272}
.sc04-palette{position:absolute;right:-12px;top:-23px;padding:14px 16px;border:1px solid var(--line);border-radius:15px;background:rgba(6,12,6,.96);box-shadow:0 24px 50px rgba(0,0,0,.5)}
.sc04-palette small{display:block;margin-bottom:9px;color:var(--muted);font: .59rem 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase}
.sc04-swatches{display:flex;gap:7px}
.sc04-swatches i{width:25px;height:25px;border-radius:8px}
.sc04-gamehouse{padding-top:0}
.sc04-gh-hero{position:relative;min-height:500px;overflow:hidden;border:1px solid rgba(57,255,20,.34);border-radius:32px;box-shadow:0 45px 100px rgba(0,0,0,.6)}
.sc04-gh-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sc04-gh-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(2,6,2,.94),rgba(2,6,2,.55) 52%,rgba(2,6,2,.05)),linear-gradient(0deg,rgba(2,6,2,.86),transparent 55%)}
.sc04-gh-content{position:absolute;z-index:2;left:clamp(24px,5vw,64px);bottom:clamp(28px,5vw,58px);max-width:590px}
.sc04-gh-content h2{margin:16px 0 14px;font-size:clamp(2.3rem,5.4vw,4.2rem)}
.sc04-gh-content p{margin:0 0 25px;color:#d7e8d1;font-size:1.03rem;line-height:1.65}
.sc04-gh-play{position:absolute;z-index:3;right:clamp(24px,5vw,64px);bottom:clamp(28px,5vw,58px);display:flex;flex-direction:column;align-items:center;gap:12px;border:0;background:none;color:white;font-size:.84rem;font-weight:900}
.sc04-play{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:var(--green);color:#04150a;box-shadow:0 0 0 13px rgba(57,255,20,.15),0 18px 40px rgba(57,255,20,.35)}
.sc04-gh-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:20px}
.sc04-gh-card{padding:22px 18px;border:1px solid var(--line);border-radius:20px;background:var(--panel);transition:.25s}
.sc04-gh-card:hover{transform:translateY(-5px);border-color:rgba(57,255,20,.5)}
.sc04-gh-card .ic{display:grid;place-items:center;width:47px;height:47px;margin-bottom:14px;border-radius:14px;background:rgba(57,255,20,.12);color:var(--green)}
.sc04-gh-card h3{margin:0 0 7px;font-size:1rem;font-weight:900}
.sc04-gh-card p{margin:0;color:var(--muted);font-size:.86rem;line-height:1.55}
.sc04-bento{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.sc04-bento article{position:relative;overflow:hidden;padding:27px;border:1px solid var(--line);border-radius:23px;background:linear-gradient(170deg,var(--panel2),var(--panel));transition:.25s}
.sc04-bento article:hover{transform:translateY(-5px);border-color:rgba(57,255,20,.48)}
.sc04-bento .wide{grid-column:span 2}
.sc04-bento .tall{grid-row:span 2;display:flex;flex-direction:column}
.sc04-bento .ic{display:grid;place-items:center;width:49px;height:49px;border-radius:15px;background:var(--green);color:#04150a;box-shadow:0 13px 28px rgba(57,255,20,.25)}
.sc04-bento h3{margin:15px 0 8px;font-size:1.22rem;font-weight:900}
.sc04-bento p{margin:0;color:var(--muted);line-height:1.6;font-size:.93rem}
.sc04-bento .big-word{margin-top:auto;padding-top:25px;color:transparent;font:clamp(2.6rem,4.6vw,4rem)/1 Anton,sans-serif;text-transform:uppercase;-webkit-text-stroke:1.4px var(--green)}
.sc04-bento img{width:100%;aspect-ratio:16/9;margin-top:18px;border-radius:15px;object-fit:cover}
.sc04-voices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.sc04-voice{padding:26px;border:1px dashed rgba(141,255,87,.42);border-radius:23px;background:rgba(57,255,20,.025)}
.sc04-who{display:flex;align-items:center;gap:12px;margin-bottom:17px}
.sc04-avatar{display:grid;place-items:center;flex:none;width:49px;height:49px;border:1px dashed rgba(141,255,87,.55);border-radius:50%;background:rgba(57,255,20,.06);color:var(--green)}
.sc04-who strong{display:block;font-size:.95rem}
.sc04-who small{color:var(--muted);font-weight:600}
.sc04-stars{display:flex;gap:4px;margin-bottom:14px;color:var(--green)}
.sc04-voice p{margin:0;color:var(--muted);font-size:.92rem;line-height:1.65}
.sc04-faq-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:48px;align-items:start}
.sc04-faq-item{overflow:hidden;margin-bottom:12px;border:1px solid var(--line);border-radius:18px;background:var(--panel)}
.sc04-faq-item button{display:flex;align-items:center;justify-content:space-between;gap:15px;width:100%;min-height:65px;padding:17px 20px;border:0;background:none;color:white;text-align:left;font-weight:850}
.sc04-faq-plus{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:rgba(57,255,20,.12);color:var(--green);transition:.25s}
.sc04-faq-item.open .sc04-faq-plus{transform:rotate(45deg);background:var(--green);color:#04150a}
.sc04-faq-answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.sc04-faq-item.open .sc04-faq-answer{grid-template-rows:1fr}
.sc04-faq-answer>div{overflow:hidden}
.sc04-faq-answer p{margin:0;padding:0 20px 21px;color:var(--muted);line-height:1.65}
.sc04-final{padding-top:0}
.sc04-final-box{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:30px;align-items:center;overflow:hidden;padding:clamp(38px,7vw,74px);border-radius:34px;background:linear-gradient(135deg,var(--soft),var(--green) 48%,#1fc40c);color:#04150a}
.sc04-final-box:before{content:'';position:absolute;top:-220px;right:-130px;width:500px;height:500px;border-radius:50%;background:rgba(255,255,255,.2)}
.sc04-final-box h2{position:relative;font-size:clamp(2.6rem,6vw,4.8rem)}
.sc04-final-box p{position:relative;max-width:52ch;color:#0a2d12;font-size:1.04rem;font-weight:650;line-height:1.65}
.sc04-final-ctas{position:relative;display:flex;flex-wrap:wrap;gap:12px;margin-top:25px}
.sc04-btn-dark{background:#04150a;color:var(--soft)}
.sc04-btn-outline{border:2px solid #04150a;background:transparent;color:#04150a}
.sc04-final-box img{position:relative;justify-self:center;width:min(300px,100%);max-height:300px;object-fit:contain;filter:drop-shadow(0 25px 30px rgba(4,40,8,.35))}
.sc04-footer{padding:65px 0 30px;border-top:1px solid var(--line);background:#030503}
.sc04-foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.1fr;gap:38px}
.sc04-footer p{color:var(--muted);line-height:1.65;font-size:.92rem}
.sc04-footer h4{margin:0 0 15px;color:var(--soft);font:700 .7rem 'JetBrains Mono',monospace;letter-spacing:.17em;text-transform:uppercase}
.sc04-foot-links{display:grid;gap:5px}
.sc04-foot-links a{display:flex;align-items:center;min-height:34px;color:#cfdfca;font-size:.9rem;font-weight:650}
.sc04-foot-links a:hover{color:var(--soft)}
.sc04-socials{display:flex;gap:9px;margin-top:17px}
.sc04-socials a{display:grid;place-items:center;width:41px;height:41px;border:1px solid var(--line);border-radius:50%;color:white}
.sc04-socials a:hover{border-color:var(--green);background:var(--green);color:#04150a}
.sc04-foot-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:42px;padding-top:22px;border-top:1px solid var(--line);color:#7d9279;font-size:.85rem}
.sc04-modal-backdrop{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(2,5,2,.84);backdrop-filter:blur(10px)}
.sc04-modal{position:relative;width:min(760px,100%);max-height:92vh;overflow:auto;border:1px solid rgba(57,255,20,.4);border-radius:26px;background:var(--panel);box-shadow:0 45px 110px rgba(0,0,0,.72)}
.sc04-modal-media{position:relative}
.sc04-modal-media img{width:100%;aspect-ratio:16/7;object-fit:cover}
.sc04-modal-close{position:absolute;top:14px;right:14px;display:grid;place-items:center;width:43px;height:43px;border:0;border-radius:50%;background:rgba(3,8,3,.88);color:white}
.sc04-modal-body{padding:27px}
.sc04-modal-body h3{margin:12px 0;font-size:1.8rem;font-weight:900}
.sc04-modal-body p{color:var(--muted);line-height:1.65}
.sc04-modal-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:23px 0;padding:0;list-style:none}
.sc04-modal-list li{display:flex;align-items:flex-start;gap:8px;color:#d9e6d5;font-size:.9rem;line-height:1.45}
.sc04-modal-list svg{flex:none;margin-top:2px;color:var(--green)}
.sc04-video-slot{display:grid;place-items:center;min-height:300px;padding:25px;background:radial-gradient(circle at 50% 45%,rgba(57,255,20,.16),transparent 40%),#030503;text-align:center;color:white;font-weight:800}
.sc04-video-slot small{display:block;margin-top:9px;color:var(--muted);font-weight:600}
@media(max-width:1020px){
 .sc04-menu{gap:0}.sc04-menu a{padding:10px 9px;font-size:.82rem}.sc04-student{padding:10px 13px;font-size:.78rem}
 .sc04-gh-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.sc04-bento{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
 .sc04-nav{min-height:64px}.sc04-menu{display:none;position:absolute;top:64px;left:0;right:0;flex-direction:column;align-items:stretch;gap:4px;padding:14px 20px 20px;border-top:1px solid var(--line);background:rgba(4,8,4,.98)}
 .sc04-menu.open{display:flex}.sc04-menu a{padding:12px;font-size:.95rem}.sc04-burger{display:grid}.sc04-nav-actions{margin-left:auto}
 .sc04-hero{padding-top:55px}.sc04-hero-grid{grid-template-columns:1fr;gap:15px}.sc04-hero-copy{max-width:720px}
 .sc04-hero h1{font-size:clamp(2.7rem,11vw,4.8rem)}.sc04-mascot{width:min(470px,90%);margin:0 auto}
 .sc04-chip.a{left:-2%}.sc04-chip.b{right:-2%}.sc04-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:30px}
 .sc04-courses{grid-template-columns:1fr}.sc04-steps{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-track{grid-template-columns:1fr;gap:48px}.sc04-mock{margin:0 16px 20px}
 .sc04-gh-hero{min-height:560px}.sc04-gh-hero:after{background:linear-gradient(0deg,rgba(2,6,2,.94),rgba(2,6,2,.48) 65%,rgba(2,6,2,.12))}
 .sc04-gh-content{right:22px;left:22px;bottom:30px}.sc04-gh-play{right:22px;top:22px;bottom:auto}.sc04-play{width:58px;height:58px}
 .sc04-gh-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.sc04-voices{grid-template-columns:1fr}.sc04-faq-grid{grid-template-columns:1fr;gap:22px}
 .sc04-final-box{grid-template-columns:1fr}.sc04-final-box img{position:absolute;right:-10px;bottom:-25px;width:170px;opacity:.28}
}
@media(max-width:520px){
 .sc04 .wrap{width:calc(100% - 30px)}.sc04-student{min-width:0;padding:9px 11px;font-size:.73rem}
 .sc04-brand{font-size:1.18rem}.sc04-hero-ctas .btn{min-height:46px;padding:12px 16px;font-size:.86rem}
 .sc04-badges{font-size:.76rem}.sc04-shortcut{min-height:100px;padding:13px;gap:11px}.sc04-shortcut-icon{width:39px;height:39px}.sc04-shortcut strong{font-size:.83rem}.sc04-shortcut small{font-size:.68rem}
 .sc04-steps{gap:10px}.sc04-step{padding:19px 16px}.sc04-step h3{font-size:1.05rem}.sc04-step p{font-size:.84rem}
 .sc04-code{left:-12px;bottom:-18px;padding:12px 13px;font-size:.65rem}.sc04-palette{right:-8px;top:-18px;padding:11px 12px}
 .sc04-gh-cards{grid-template-columns:1fr}.sc04-bento{grid-template-columns:1fr}.sc04-bento .wide{grid-column:auto}.sc04-bento .tall{grid-row:auto}
 .sc04-foot-grid{grid-template-columns:1fr;gap:24px}.sc04-foot-bottom{font-size:.77rem}
 .sc04-modal-list{grid-template-columns:1fr}.sc04-modal-body{padding:21px}
}
@media(prefers-reduced-motion:reduce){.sc04 *, .sc04 *:before,.sc04 *:after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
/* ===== Revisão UX/UI aprovada: página mais ampla e navegação mais clara ===== */
.sc04{--muted:#b3c8ae;--max:1400px;--gutter:clamp(18px,2.8vw,48px);--header-h:76px;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.sc04 .wrap{width:min(calc(var(--max) + (var(--gutter) * 2)),100%);margin-inline:auto;padding-inline:var(--gutter)}
.sc04 section{padding:clamp(76px,7.5vw,118px) 0}
.sc04 section[id]{scroll-margin-top:calc(var(--header-h) + 20px)}
.sc04 h2{font-size:clamp(2.3rem,4.2vw,3.9rem)}
.sc04 .lead{max-width:64ch;font-size:1.07rem;line-height:1.68}
.sc04 .section-head{gap:24px 40px;margin-bottom:48px}
.sc04 .section-head .lead{margin-top:16px}
.sc04 :focus-visible{outline:3px solid var(--soft);outline-offset:3px;border-radius:8px}
.sc04-skip{position:fixed;top:-80px;left:16px;z-index:120;background:var(--green);color:#04150a;font-weight:800;padding:14px 22px;border-radius:14px;transition:top .25s}
.sc04-skip:focus{top:14px}
.sc04-progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:80;pointer-events:none}
.sc04-progress i{display:block;height:100%;background:linear-gradient(90deg,#16a30a,var(--green),var(--soft));transform-origin:0 50%}
.sc04-header{background:linear-gradient(180deg,rgba(4,7,4,.88),rgba(4,8,4,.72));transition:background .3s,border-color .3s,box-shadow .3s}
.sc04-header.scrolled{background:rgba(4,8,4,.9);border-color:var(--line);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.sc04-nav{gap:32px;min-height:var(--header-h)}
.sc04-brand{font-size:1.5rem;min-height:48px;flex:none}
.sc04-menu{gap:4px}
.sc04-menu a{display:inline-flex;align-items:center;min-height:46px;padding:12px 18px;font-size:.97rem;font-weight:600}
.sc04-menu a.active{background:rgba(57,255,20,.14);color:var(--soft);box-shadow:inset 0 0 0 1px rgba(57,255,20,.35)}
.sc04-menu .sc04-menu-cta{display:none}
.sc04-nav-actions{gap:12px}
.sc04-icon-btn{width:46px;height:46px;flex:none;transition:border-color .25s,color .25s,background .25s}
.sc04-icon-btn:hover{background:rgba(57,255,20,.08)}
.sc04-student{display:inline-flex;align-items:center;min-height:48px;padding:12px 24px;font-size:.93rem;box-shadow:0 10px 34px rgba(57,255,20,.28);transition:transform .25s,box-shadow .25s}
.sc04-student:hover{transform:translateY(-3px);box-shadow:0 18px 44px rgba(57,255,20,.42)}
.sc04 .btn{min-height:54px;padding:15px 30px;border-radius:16px;font-size:1rem}
.sc04 .btn-sm{min-height:48px;padding:12px 24px;font-size:.93rem}
.sc04-searchbar{background:rgba(4,8,4,.96)}
.sc04-search-inner{gap:12px;padding-top:18px;padding-bottom:6px}
.sc04-search-inner input{min-height:52px;border-radius:14px;padding:0 18px;font-size:1rem;transition:border-color .25s,box-shadow .25s}
.sc04-search-inner input:focus{box-shadow:0 0 0 4px rgba(57,255,20,.14)}
.sc04-search-hints{display:flex;flex-wrap:wrap;align-items:center;gap:9px;padding-top:8px;padding-bottom:18px;color:var(--muted);font-size:.88rem;font-weight:600}
.sc04-hint{min-height:38px;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:#dcebda;font-weight:700;font-size:.88rem;transition:.25s}
.sc04-hint:hover{border-color:var(--green);color:var(--soft);background:rgba(57,255,20,.08)}
.sc04-hero{padding:calc(var(--header-h) + 72px) 0 0;background:radial-gradient(1000px 560px at 84% 16%,rgba(57,255,20,.16),transparent 62%),radial-gradient(760px 480px at 2% 72%,rgba(57,255,20,.07),transparent 60%),linear-gradient(180deg,#050805,var(--bg2))}
.sc04-hero-grid{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(36px,4.5vw,76px)}
.sc04-hero h1{font-size:clamp(3rem,5.6vw,5.6rem);margin:24px 0 22px;overflow-wrap:break-word}
.sc04-hero h1 .line:first-child{white-space:nowrap;font-size:.8em;letter-spacing:.02em}
.sc04-hero .sub{max-width:56ch;font-size:clamp(1.05rem,1.5vw,1.22rem);line-height:1.68;color:#d3e4cd}
.sc04-hero-ctas{gap:14px;margin-top:34px}
.sc04-badges{gap:12px 26px;margin-top:32px;font-size:.94rem;font-weight:600}
.sc04-mascot{width:min(580px,100%)}
.sc04-mascot img{max-height:none;border-radius:46% 54% 52% 48%/42% 46% 54% 58%;box-shadow:0 40px 90px rgba(0,0,0,.65),0 0 0 1px rgba(141,255,87,.25),0 0 70px rgba(57,255,20,.22)}
.sc04-chip{padding:12px 17px;border-radius:16px;font-size:.9rem}
.sc04-chip.a{top:5%;left:-2%;animation:sc04-float 7s ease-in-out infinite reverse}
.sc04-chip.b{right:-2%;bottom:7%;animation:sc04-float 8s ease-in-out infinite}
.sc04-shortcuts{gap:18px;margin-top:60px}
.sc04-shortcut{display:block;min-height:130px;padding:0;border-radius:22px;background:var(--panel);box-shadow:0 20px 44px rgba(0,0,0,.45)}
.sc04-shortcut>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;transition:opacity .4s,transform .4s}
.sc04-shortcut:hover>img,.sc04-shortcut:focus-visible>img{opacity:.82;transform:scale(1.06)}
.sc04-shortcut:after{background:linear-gradient(90deg,rgba(3,8,3,.9),rgba(3,8,3,.28))}
.sc04-shortcut-in{position:relative;z-index:1;display:flex;align-items:center;gap:15px;height:100%;min-height:130px;padding:22px}
.sc04-shortcut-icon{width:54px;height:54px;box-shadow:0 0 0 8px rgba(57,255,20,.18),0 12px 28px rgba(57,255,20,.35);transition:transform .3s}
.sc04-shortcut:hover .sc04-shortcut-icon{transform:scale(1.1)}
.sc04-shortcut strong{font-size:1.1rem}
.sc04-shortcut small{color:#c9ddc2;font-weight:600;font-size:.85rem}
.sc04-shortcut-arrow{position:absolute;z-index:1;top:16px;right:16px;display:grid;place-items:center;width:34px;height:34px;border:1px solid rgba(141,255,87,.45);border-radius:50%;color:var(--soft);opacity:0;transform:translate(-4px,4px);transition:.3s}
.sc04-shortcut:hover .sc04-shortcut-arrow,.sc04-shortcut:focus-visible .sc04-shortcut-arrow{opacity:1;transform:none}
.sc04-marquee{margin-top:60px;padding:15px 0;background:rgba(57,255,20,.05);transform:rotate(-.4deg) scale(1.01)}
.sc04-filters{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:-14px 0 30px}
.sc04-filter{min-height:46px;padding:11px 22px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:#dcebda;font-weight:800;font-size:.94rem;transition:.25s}
.sc04-filter:hover{border-color:var(--green);color:var(--soft);transform:translateY(-2px)}
.sc04-filter[aria-pressed="true"]{background:var(--green);border-color:var(--green);color:#04150a;box-shadow:0 10px 28px rgba(57,255,20,.3)}
.sc04-results{margin-left:auto;color:var(--muted);font-weight:600;font-size:.92rem}
.sc04-courses{gap:26px}
.sc04-course{border-radius:28px;transition:transform .35s,border-color .35s,box-shadow .35s}
.sc04-course:hover{transform:translateY(-8px);box-shadow:0 34px 70px rgba(0,0,0,.55),0 0 44px rgba(57,255,20,.12)}
.sc04-course-media{aspect-ratio:16/7.6}
.sc04-course:hover .sc04-course-media img{transform:scale(1.07)}
.sc04-tag{top:18px;left:18px;padding:8px 13px;font-size:.68rem;letter-spacing:.12em}
.sc04-course-num{bottom:10px;color:transparent;-webkit-text-stroke:1.4px rgba(141,255,87,.75);font-size:2.7rem}
.sc04-course-body{padding:30px 32px 32px}
.sc04-course h3{margin-bottom:11px;font-size:1.65rem;letter-spacing:-.01em}
.sc04-course p{font-size:1.02rem;line-height:1.65}
.sc04-topics{gap:11px;margin:22px 0 26px}
.sc04-topics li{color:#e0efdb;font-weight:600}
.sc04-course-link{align-self:flex-start;width:auto;min-height:50px;gap:12px;padding:8px 2px;border-top:0;font-size:1.02rem}
.sc04-course-link .arrow{width:40px;height:40px;border:1px solid rgba(57,255,20,.5);background:none;transition:.3s}
.sc04-course-link:hover .arrow,.sc04-course-link:focus-visible .arrow{transform:translateX(4px)}
.sc04-empty{margin-top:26px;font-size:1.07rem}
.sc04-method{background:radial-gradient(900px 460px at 50% 0%,rgba(57,255,20,.08),transparent 65%),var(--bg2);border-block:1px solid var(--line)}
.sc04-steps{gap:22px}
.sc04-steps:before{content:'';position:absolute;left:4%;right:4%;top:52px;height:3px;border-radius:99px;background:repeating-linear-gradient(90deg,var(--green) 0 12px,transparent 12px 24px);opacity:.45}
.sc04-step{padding:34px 28px;border-radius:24px;background:rgba(255,255,255,.025);transition:transform .3s,border-color .3s}
.sc04-step:hover{transform:translateY(-6px);border-color:rgba(57,255,20,.5)}
.sc04-step-num{position:relative;z-index:1;width:58px;height:68px;margin-bottom:22px;border-radius:62% 62% 62% 62%/82% 82% 40% 40%;background:linear-gradient(165deg,var(--soft),#16a30a);box-shadow:0 14px 30px rgba(57,255,20,.3);font-size:1.55rem}
.sc04-step h3{font-size:1.3rem}
.sc04-step p{font-size:1rem;line-height:1.65}
.sc04-track{grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(44px,5vw,84px)}
.sc04-track-points{gap:20px;margin:34px 0 38px}
.sc04-track-point{gap:16px}
.sc04-track-ic{width:50px;height:50px;border-radius:15px}
.sc04-track-point strong{margin-bottom:4px;font-size:1.05rem}
.sc04-track-point span{font-size:1rem;line-height:1.6}
.sc04-browser{border-radius:24px;box-shadow:0 44px 90px rgba(0,0,0,.6)}
.sc04-code{left:-26px;bottom:-30px;padding:19px 21px;border-radius:18px;font-size:.84rem}
.sc04-palette{right:-14px;top:-26px;padding:17px 19px;border-radius:18px}
.sc04-swatches i{width:32px;height:32px;border-radius:10px}
.sc04-gh-hero{min-height:0;border-radius:34px;box-shadow:0 50px 110px rgba(0,0,0,.65)}
.sc04-gh-hero>img{position:relative;height:clamp(520px,74vh,700px);opacity:.5}
.sc04-gh-hero:after{background:linear-gradient(90deg,rgba(2,6,2,.92),rgba(2,6,2,.55) 46%,transparent 78%),linear-gradient(0deg,rgba(2,6,2,.85),transparent 45%)}
.sc04-gh-content{left:clamp(28px,4.5vw,72px);bottom:clamp(32px,4.5vw,64px);max-width:650px}
.sc04-gh-content h2{margin:18px 0 16px;font-size:clamp(2.4rem,4.8vw,4.4rem)}
.sc04-gh-content p{margin-bottom:28px;color:#dbeccf;font-size:1.07rem;line-height:1.68}
.sc04-gh-play{right:clamp(28px,4.5vw,72px);bottom:clamp(32px,4.5vw,64px);gap:13px;min-width:104px;min-height:104px;font-size:.87rem}
.sc04-play{width:86px;height:86px;box-shadow:0 0 0 14px rgba(57,255,20,.16),0 20px 44px rgba(57,255,20,.4);transition:transform .3s}
.sc04-gh-play:hover .sc04-play{transform:scale(1.1)}
.sc04-gh-cards{gap:18px;margin-top:24px}
.sc04-gh-card{padding:27px 23px;border-radius:22px;transition:transform .3s,border-color .3s}
.sc04-gh-card:hover{transform:translateY(-6px);border-color:rgba(57,255,20,.55)}
.sc04-gh-card .ic{width:52px;height:52px;border-radius:15px;margin-bottom:17px}
.sc04-gh-card h3{font-size:1.08rem}
.sc04-gh-card p{font-size:.94rem;line-height:1.58}
.sc04-gallery{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:18px;margin-top:18px}
.sc04-slot{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;min-height:190px;padding:24px;border:1.6px dashed rgba(141,255,87,.45);border-radius:22px;background:rgba(57,255,20,.03);color:var(--muted);font-weight:700;text-align:center}
.sc04-slot svg{color:var(--green)}
.sc04-slot small{color:#8aa184;font-weight:600}
.sc04-bento{gap:20px}
.sc04-bento article{padding:34px;border-radius:26px;transition:transform .3s,border-color .3s}
.sc04-bento article:hover{border-color:rgba(57,255,20,.5)}
.sc04-bento .ic{width:56px;height:56px;border-radius:16px;box-shadow:0 14px 30px rgba(57,255,20,.3)}
.sc04-bento h3{margin:18px 0 10px;font-size:1.4rem}
.sc04-bento p{line-height:1.66;font-size:1rem}
.sc04-bento .big-word{padding-top:28px;font-size:clamp(1.9rem,3.6vw,3.6rem);line-height:1;white-space:nowrap;-webkit-text-stroke:1.6px var(--green)}
.sc04-voices{gap:22px}
.sc04-voice{padding:34px;border-width:1.6px;border-radius:26px}
.sc04-who{gap:15px;margin-bottom:19px}
.sc04-avatar{width:56px;height:56px;border-width:1.6px}
.sc04-stars{margin-bottom:17px;letter-spacing:3px}
.sc04-voice p{font-size:1rem;line-height:1.68}
.sc04-faq-grid{gap:clamp(40px,5vw,76px)}
.sc04-faq-item{margin-bottom:15px;border-radius:22px;transition:border-color .3s}
.sc04-faq-item:hover,.sc04-faq-item.open{border-color:rgba(57,255,20,.45)}
.sc04-faq-item button{min-height:68px;padding:24px 26px;font-size:1.06rem;line-height:1.4}
.sc04-faq-plus{width:38px;height:38px;transition:.35s}
.sc04-faq-answer p{padding:0 26px 26px;line-height:1.68}
.sc04-final-box{gap:40px;padding:clamp(46px,6vw,84px);border-radius:36px}
.sc04-final-box:before{width:560px;height:560px;right:-150px;top:-240px;border-radius:46% 54% 58% 42%/48% 44% 56% 52%;background:rgba(255,255,255,.22)}
.sc04-final-box h2{font-size:clamp(2.7rem,5.4vw,5rem)}
.sc04-final-box p{font-size:1.1rem;line-height:1.68;font-weight:600;max-width:54ch}
.sc04-final-ctas{gap:14px;margin-top:32px}
.sc04-final-box img{width:min(380px,100%);max-height:none;border-radius:46% 54% 52% 48%/42% 46% 54% 58%;box-shadow:0 34px 70px rgba(4,40,8,.45)}
.sc04-footer{padding:82px 0 38px}
.sc04-foot-grid{gap:clamp(36px,4vw,64px)}
.sc04-footer p{line-height:1.68;font-size:1rem}
.sc04-footer h4{margin-bottom:19px}
.sc04-foot-links a{min-height:42px;padding:9px 0;color:#d3e4cd;transition:color .25s,transform .25s}
.sc04-foot-links a:hover{transform:translateX(4px)}
.sc04-socials{gap:11px;margin-top:22px}
.sc04-socials a{width:48px;height:48px;transition:.25s}
.sc04-socials a:hover{transform:translateY(-3px)}
.sc04-foot-bottom{margin-top:56px;padding-top:28px;color:#8aa184;font-size:.91rem;font-weight:600}
.sc04-modal-backdrop{z-index:90;padding:18px;background:rgba(2,5,2,.82)}
.sc04-modal{width:min(820px,100%);border-radius:28px;box-shadow:0 50px 120px rgba(0,0,0,.7);animation:sc04-pop .35s ease}
@keyframes sc04-pop{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}
.sc04-modal-media img{aspect-ratio:16/8}
.sc04-modal-close{top:16px;right:16px;z-index:3;width:48px;height:48px;transition:.25s}
.sc04-modal-close:hover{background:var(--green);color:#04150a;transform:rotate(90deg)}
.sc04-modal-body{padding:34px clamp(26px,5vw,46px) 42px}
.sc04-modal-body h3{margin:13px 0 11px;font-size:clamp(1.8rem,4vw,2.4rem)}
.sc04-modal-body p{line-height:1.7}
.sc04-modal-list{gap:12px 30px;margin:24px 0 30px}
.sc04-modal-actions{display:flex;flex-wrap:wrap;gap:12px}
.sc04-video-slot{position:relative;aspect-ratio:16/9;min-height:0;gap:15px;padding:28px;background:radial-gradient(600px 300px at 50% 40%,rgba(57,255,20,.16),transparent),#060a06;color:var(--muted)}
.sc04-video-slot .sc04-play{width:80px;height:80px}
.sc04-to-top{position:fixed;right:22px;bottom:22px;z-index:55;display:grid;place-items:center;width:54px;height:54px;border:1px solid rgba(57,255,20,.5);border-radius:50%;background:rgba(6,12,6,.92);backdrop-filter:blur(10px);color:var(--soft);box-shadow:0 18px 40px rgba(0,0,0,.55);transition:background .3s,color .3s,transform .3s;animation:sc04-pop .35s ease}
.sc04-to-top:hover{background:var(--green);color:#04150a}
.sc04 .reveal.in{animation:sc04-fade-up .8s ease both}
@keyframes sc04-fade-up{from{opacity:.25;transform:translateY(26px)}to{opacity:1;transform:none}}
@media(max-width:1100px){.sc04-gh-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:1020px){
 .sc04{--header-h:70px}
 .sc04-menu{display:none;position:absolute;top:calc(var(--header-h) + 10px);left:var(--gutter);right:var(--gutter);flex-direction:column;align-items:stretch;gap:4px;padding:14px;border:1px solid var(--line);border-radius:22px;background:rgba(5,10,5,.97);box-shadow:0 40px 80px rgba(0,0,0,.6)}
 .sc04-menu.open{display:flex}.sc04-menu a{padding:16px;min-height:54px;font-size:1.02rem}
 .sc04-menu .sc04-menu-cta{display:flex;justify-content:center;margin-top:8px;background:var(--green);color:#04150a;font-weight:800}
 .sc04-burger{display:grid}.sc04-nav-actions{margin-left:auto}
 .sc04-hero{padding-top:calc(var(--header-h) + 48px)}.sc04-hero-grid{grid-template-columns:1fr}
 .sc04-mascot{width:min(460px,94%)}.sc04-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.sc04-steps:before{display:none}
 .sc04-track,.sc04-faq-grid{grid-template-columns:1fr}
 .sc04-bento{grid-template-columns:repeat(2,minmax(0,1fr))}.sc04-voices{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-code{left:8px}.sc04-palette{right:8px}
}
@media(max-width:640px){
 .sc04-nav{gap:12px}.sc04-student{display:none}.sc04-brand{font-size:1.35rem}
 .sc04-hero h1{font-size:clamp(2.45rem,11vw,3.4rem)}
 .sc04-hero h1 .line:first-child{font-size:.74em;letter-spacing:.01em}
 .sc04-hero-ctas .btn{flex:1 1 150px;padding-inline:14px}
 .sc04-chip{padding:10px 13px;font-size:.82rem}.sc04-chip.a{left:0}.sc04-chip.b{right:0}
 .sc04-shortcuts{gap:12px;margin-top:44px}
 .sc04-shortcut{min-height:142px}.sc04-shortcut-in{min-height:142px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:10px;padding:16px}
 .sc04-shortcut-icon{width:39px;height:39px}.sc04-shortcut-arrow{display:none}
 .sc04-marquee{margin-top:44px}.sc04 .section-head{margin-bottom:36px}
 .sc04-filters{gap:8px}.sc04-filter{min-height:44px;padding:10px 17px;font-size:.9rem}
 .sc04-results{width:100%;margin-left:0}
 .sc04-courses,.sc04-voices,.sc04-gallery{grid-template-columns:1fr}
 .sc04-course-body{padding:26px 24px 28px}.sc04-course-media{aspect-ratio:16/9}
 .sc04-steps{grid-template-columns:1fr}
 .sc04-gh-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .sc04-gh-card{padding:22px 18px}.sc04-gh-card:last-child{grid-column:span 2}
 .sc04-gh-hero>img{height:560px}.sc04-gh-content{right:22px;left:22px;bottom:26px}
 .sc04-gh-play{right:20px;top:20px;bottom:auto;min-width:80px;min-height:80px}.sc04-play{width:64px;height:64px}
 .sc04-bento{grid-template-columns:1fr}.sc04-bento .wide{grid-column:auto}.sc04-bento .tall{grid-row:auto}
 .sc04-bento article{padding:28px 24px}.sc04-voice{padding:28px 24px}
 .sc04-final-box{grid-template-columns:1fr;padding:42px 26px}.sc04-final-box img{position:absolute;right:-10px;bottom:-25px;width:170px;opacity:.28}
 .sc04-final-ctas .btn{flex:1}.sc04-foot-grid{grid-template-columns:1fr}
 .sc04-modal-backdrop{padding:12px}.sc04-modal-list{grid-template-columns:1fr}
 .sc04-code{position:relative;left:0;bottom:0;margin-top:16px}.sc04-palette{display:none}
 .sc04-search-inner{flex-wrap:wrap}.sc04-search-inner input{flex:1 1 200px}
 .sc04-to-top{right:16px;bottom:16px}
 .sc04 section{padding:64px 0}.sc04-footer{padding:64px 0 34px}
}
@media(prefers-reduced-motion:reduce){
 .sc04 *, .sc04 *:before,.sc04 *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
 .sc04 .reveal{opacity:1;transform:none}.sc04-marquee-track{animation:none}
}

/* ===== Nova versão: hero em tela cheia, mascote sem oval, dropdown, vídeos, novo "Por que aprender aqui" e mobile clean ===== */
.sc04 section.sc04-hero{min-height:calc(100svh - var(--header-h));display:flex;flex-direction:column;padding:clamp(22px,3.6vh,42px) 0 0}
.sc04-hero>.wrap{flex:1;display:flex;flex-direction:column;width:min(calc(var(--max) + (var(--gutter) * 2)),100%)}
.sc04-hero-grid{flex:1;min-height:0;align-items:center}
.sc04-hero h1{font-size:clamp(2.9rem,min(5.3vw,9.2vh),5.5rem)}
.sc04-mascot{width:min(560px,60vh,100%)}
.sc04-mascot:before{inset:10% 2% 4%;background:radial-gradient(closest-side,rgba(57,255,20,.30),transparent 72%)}
.sc04-mascot img{border-radius:0;box-shadow:none;filter:drop-shadow(0 30px 45px rgba(0,0,0,.55))}
.sc04-mascot-loading{aspect-ratio:1;display:grid;place-items:center;color:var(--soft);font:700 .75rem 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
.sc04-final-box img{border-radius:0;box-shadow:none}
.sc04-shortcuts{margin-top:clamp(24px,3.6vh,44px)}
.sc04-shortcut{min-height:112px}
.sc04-shortcut-in{min-height:112px}
.sc04-marquee{margin-top:clamp(26px,4vh,48px)}
/* respiro enxuto entre a faixa marquee e a seção de cursos */
.sc04 #cursos{padding-top:clamp(38px,4.2vw,58px)}
@keyframes sc04-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes sc04-hero-in{from{opacity:0;transform:translateY(34px) scale(.97)}to{opacity:1;transform:none}}
.sc04-hero-copy>*{animation:sc04-rise .85s cubic-bezier(.22,.8,.3,1) both}
.sc04-hero-copy>*:nth-child(2){animation-delay:.1s}
.sc04-hero-copy>*:nth-child(3){animation-delay:.2s}
.sc04-hero-copy>*:nth-child(4){animation-delay:.3s}
.sc04-hero-copy>*:nth-child(5){animation-delay:.4s}
.sc04-mascot{animation:sc04-hero-in 1s cubic-bezier(.22,.8,.3,1) .15s both}
.sc04-shortcuts{animation:sc04-rise .9s cubic-bezier(.22,.8,.3,1) .45s both}
.sc04-chip{animation:sc04-float 7s ease-in-out infinite}
.sc04-chip.b{animation-duration:8.5s;animation-direction:reverse}
/* Dropdown Cursos */
.sc04-dropdown-wrap{position:relative}
.sc04-menu .sc04-dropdown-btn{display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:12px 18px;border:0;border-radius:999px;background:none;color:#dcebda;font-size:.97rem;font-weight:600;transition:.2s}
.sc04-menu .sc04-dropdown-btn:hover,.sc04-menu .sc04-dropdown-btn.active{background:rgba(57,255,20,.14);color:var(--soft)}
.sc04-dropdown-btn svg{transition:transform .25s}
.sc04-dropdown-btn[aria-expanded="true"] svg{transform:rotate(180deg)}
.sc04-dropdown{position:absolute;top:calc(100% + 12px);left:50%;z-index:60;display:grid;gap:4px;width:340px;padding:10px;border:1px solid rgba(57,255,20,.35);border-radius:20px;background:rgba(5,11,5,.98);box-shadow:0 40px 80px rgba(0,0,0,.65);opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,10px);transition:opacity .25s,transform .25s,visibility .25s}
.sc04-dropdown.open{opacity:1;visibility:visible;pointer-events:auto;transform:translate(-50%,0)}
.sc04-dropdown a,.sc04-dropdown button{display:flex;align-items:center;gap:13px;width:100%;padding:12px 14px;border:0;border-radius:14px;background:none;color:white;text-align:left;transition:background .2s}
.sc04-dropdown a:hover,.sc04-dropdown button:hover{background:rgba(57,255,20,.1)}
.sc04-dropdown img{width:52px;height:52px;flex:none;border-radius:12px;object-fit:cover}
.sc04-dropdown strong{display:block;font-size:.98rem}
.sc04-dropdown small{display:block;margin-top:2px;color:var(--muted);font-size:.8rem;font-weight:600}
.sc04-dropdown .go{margin-left:auto;color:var(--green);flex:none}
/* Atalhos com play de vídeo separado */
.sc04-shortcut{display:block;padding:0;text-align:left}
.sc04-shortcut-main{position:absolute;inset:0;z-index:1;border:0;background:none;color:white;text-align:left}
.sc04-shortcut-in{pointer-events:none;padding-left:92px}
.sc04-shortcut-play{position:absolute;z-index:3;left:22px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:54px;height:54px;border:0;border-radius:50%;background:var(--green);color:#04150a;box-shadow:0 0 0 8px rgba(57,255,20,.18),0 12px 28px rgba(57,255,20,.35);transition:transform .3s}
.sc04-shortcut-play:hover{transform:translateY(-50%) scale(1.12)}
.sc04-shortcut-play:before{content:'';position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(57,255,20,.55);animation:sc04-pulse 2.4s ease-out infinite}
@keyframes sc04-pulse{0%{transform:scale(.82);opacity:.9}70%{transform:scale(1.22);opacity:0}100%{opacity:0}}
.sc04-shortcut:hover .sc04-shortcut-play{transform:translateY(-50%) scale(1.08)}
/* Modal de vídeo */
.sc04-video-frame{position:relative;aspect-ratio:16/9;background:#000}
.sc04-video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.sc04-video-soon{display:grid;place-items:center;gap:14px;aspect-ratio:16/9;padding:28px;background:radial-gradient(600px 300px at 50% 38%,rgba(57,255,20,.18),transparent),#050905;text-align:center}
.sc04-video-soon .sc04-play{width:78px;height:78px}
.sc04-video-soon strong{font-size:1.35rem}
.sc04-video-soon p{margin:0;color:var(--muted);max-width:44ch;line-height:1.6}
/* Por que aprender aqui — novo layout */
.sc04-why{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.35fr);gap:clamp(40px,5vw,88px);align-items:start}
.sc04-why-intro{position:sticky;top:calc(var(--header-h) + 36px)}
.sc04-why-intro .lead{margin:18px 0 28px}
.sc04-why-word{color:transparent;font:clamp(2.4rem,4vw,3.8rem)/1.02 Anton,sans-serif;text-transform:uppercase;-webkit-text-stroke:1.5px rgba(57,255,20,.8)}
.sc04-why-list{display:grid}
.sc04-why-item{display:grid;grid-template-columns:64px 56px minmax(0,1fr);gap:20px;align-items:start;padding:30px 18px;border-top:1px solid var(--line);border-radius:18px;transition:background .3s,transform .3s}
.sc04-why-item:last-child{border-bottom:1px solid var(--line)}
.sc04-why-item:hover{background:linear-gradient(90deg,rgba(57,255,20,.08),transparent 70%);transform:translateX(6px)}
.sc04-why-num{color:transparent;font:2.5rem/1 Anton,sans-serif;-webkit-text-stroke:1.4px var(--green)}
.sc04-why-ic{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--green);color:#04150a;box-shadow:0 14px 30px rgba(57,255,20,.28)}
.sc04-why-item h3{margin:4px 0 8px;font-size:1.35rem;font-weight:900}
.sc04-why-item p{margin:0;color:var(--muted);line-height:1.66;font-size:1rem;max-width:58ch}
@media(max-height:840px) and (min-width:1021px){
 .sc04-hero{padding-top:18px}
 .sc04-hero h1{font-size:clamp(2.6rem,min(4.8vw,8.6vh),4.6rem);margin:16px 0 14px}
 .sc04-hero-ctas{margin-top:22px}.sc04-badges{margin-top:20px}
 .sc04-mascot{width:min(470px,54vh,100%)}
 .sc04-shortcut,.sc04-shortcut-in{min-height:96px}
 .sc04-shortcuts{margin-top:22px}.sc04-marquee{margin-top:24px}
 .sc04 #cursos{padding-top:34px}
}
@media(max-width:1020px){
 .sc04-hero{min-height:0}
 .sc04-dropdown-wrap{width:100%}
 .sc04-menu .sc04-dropdown-btn{width:100%;justify-content:space-between;padding:16px;min-height:54px;font-size:1.02rem}
 .sc04-dropdown{position:static;width:100%;margin:2px 0 8px;box-shadow:none;opacity:1;visibility:visible;pointer-events:auto;transform:none;display:none}
 .sc04-dropdown.open{display:grid}
 .sc04-why{grid-template-columns:1fr}
 .sc04-why-intro{position:static}
}
@media(max-width:640px){
 .sc04-hero{padding-top:26px}
 .sc04-hero .eyebrow{font-size:.57rem;letter-spacing:.1em;white-space:nowrap}
 .sc04-hero h1{font-size:clamp(2.5rem,12vw,3.3rem);margin:16px 0 14px}
 .sc04-hero .sub{font-size:.99rem;line-height:1.58}
 .sc04-hero .sub-extra{display:none}
 .sc04-badges,.sc04-chip{display:none}
 .sc04-hero-ctas{flex-wrap:nowrap;gap:10px;margin-top:24px}
 .sc04-hero-ctas .btn{min-height:52px}
 .sc04-hero-ctas .btn-green{flex:1.25}
 .sc04-hero-ctas .btn-ghost{flex:1;padding-inline:10px;font-size:.9rem}
 .sc04-mascot{width:min(282px,76vw);margin-top:2px}
 .sc04-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin-top:26px}
 .sc04-shortcut{min-height:104px;border-radius:18px}
 .sc04-shortcut-in{min-height:104px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:6px;padding:14px 14px 14px 70px}
 .sc04-shortcut-play{left:14px;width:44px;height:44px}
 .sc04-shortcut strong{font-size:.92rem}
 .sc04-shortcut small{font-size:.72rem}
 .sc04-why-item{grid-template-columns:44px 48px minmax(0,1fr);gap:14px;padding:24px 6px}
 .sc04-why-num{font-size:1.8rem}
 .sc04-why-ic{width:48px;height:48px;border-radius:14px}
 .sc04-why-item h3{font-size:1.16rem}
 .sc04-why-item p{font-size:.94rem}
 .sc04-dropdown img{width:46px;height:46px}
}


/* ===== Ajustes: mascote pele verde + bob, Game House 39%, professor, FAQ, CTA final, dropdown ===== */
@keyframes sc04-bob{0%,100%{transform:translateY(-14px)}50%{transform:translateY(14px)}}
/* bob perceptível e inequívoco no mascote (hero e CTA final) */
.sc04 img.sc04-bobbing{animation-name:sc04-bob;animation-duration:2.8s;animation-timing-function:ease-in-out;animation-iteration-count:infinite;will-change:transform}
/* bob do mascote sempre ativo, mesmo com "reduzir movimento" ligado (pedido do Yuri) */
@media(prefers-reduced-motion:reduce){
 .sc04 img.sc04-bobbing{animation-name:sc04-bob!important;animation-duration:2.8s!important;animation-timing-function:ease-in-out!important;animation-iteration-count:infinite!important;animation-delay:0s!important}
}
.sc04-gh-hero>img{opacity:.39}
/* ponte invisível entre gatilho e painel do dropdown (sem espaço morto) */
.sc04-dropdown:before{content:'';position:absolute;left:0;right:0;top:-16px;height:16px}
/* Professor */
.sc04-prof{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:0;overflow:hidden;border:1px solid rgba(57,255,20,.28);border-radius:32px;background:linear-gradient(150deg,#0d170c,#070b07 60%);box-shadow:0 40px 90px rgba(0,0,0,.5)}
.sc04-prof-photo{position:relative;margin:0;min-height:560px}
.sc04-prof-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 32%}
.sc04-prof-photo:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 52%,rgba(3,8,3,.88))}
.sc04-prof-photo figcaption{position:absolute;z-index:1;left:26px;right:26px;bottom:24px;display:grid;gap:4px}
.sc04-prof-photo figcaption strong{font-size:1.5rem;font-weight:900}
.sc04-prof-photo figcaption span{color:var(--soft);font-size:.88rem;font-weight:700}
.sc04-prof-loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--soft);font:700 .75rem 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
.sc04-prof-body{padding:clamp(30px,4vw,52px)}
.sc04-prof-body h3{margin:0 0 20px;font-size:clamp(1.5rem,2.4vw,2rem);font-weight:900;line-height:1.15}
.sc04-prof-roles{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.sc04-prof-roles span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid rgba(57,255,20,.4);border-radius:999px;background:rgba(57,255,20,.08);color:var(--soft);font-size:.86rem;font-weight:800}
.sc04-prof-creds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.sc04-prof-creds article{display:flex;gap:14px;padding:20px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.025);transition:border-color .3s,transform .3s}
.sc04-prof-creds article:hover{border-color:rgba(57,255,20,.5);transform:translateY(-3px)}
.sc04-prof-creds .ic{display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:14px;background:var(--green);color:#04150a;box-shadow:0 12px 26px rgba(57,255,20,.28)}
.sc04-prof-creds strong{display:block;line-height:1.35}
.sc04-prof-creds p{margin:6px 0 0;color:var(--muted);font-size:.9rem;line-height:1.55}
.sc04-prof-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:26px;padding-top:26px;border-top:1px solid var(--line)}
.sc04-prof-stats strong{display:block;color:var(--green);font:clamp(1.7rem,2.6vw,2.4rem)/1 Anton,sans-serif}
.sc04-prof-stats span{display:block;margin-top:7px;color:var(--muted);font-size:.83rem;font-weight:650;line-height:1.45}
/* FAQ mais preenchido */
.sc04-faq-section{background:radial-gradient(800px 420px at 8% 0%,rgba(57,255,20,.1),transparent 60%),linear-gradient(180deg,var(--bg),#060a06)}
.sc04-faq-intro .lead{margin:16px 0 30px}
.sc04-faq-support{display:grid;gap:12px;padding:30px;border:1px solid rgba(57,255,20,.35);border-radius:26px;background:linear-gradient(160deg,rgba(57,255,20,.13),rgba(57,255,20,.03));box-shadow:0 30px 60px rgba(0,0,0,.4)}
.sc04-faq-support .ic{display:grid;place-items:center;width:54px;height:54px;border-radius:16px;background:var(--green);color:#04150a;box-shadow:0 14px 30px rgba(57,255,20,.3)}
.sc04-faq-support strong{font-size:1.35rem;font-weight:900}
.sc04-faq-support p{margin:0;color:#cfdfca;line-height:1.62}
.sc04-faq-chips{display:flex;flex-wrap:wrap;gap:8px}
.sc04-faq-chips span{padding:7px 13px;border:1px solid rgba(141,255,87,.4);border-radius:999px;color:var(--soft);font-size:.8rem;font-weight:800}
.sc04-faq-support .btn{justify-self:start;margin-top:6px}
.sc04-faq-item{background:linear-gradient(165deg,var(--panel2),var(--panel));box-shadow:0 18px 40px rgba(0,0,0,.32)}
.sc04-faq-item.open{border-color:rgba(57,255,20,.55);background:linear-gradient(165deg,#12220f,var(--panel))}
.sc04-faq-num{flex:none;color:transparent;font:1.5rem/1 Anton,sans-serif;-webkit-text-stroke:1.2px var(--green)}
.sc04-faq-q{flex:1}
.sc04-faq-answer p{padding-left:76px}
.sc04-logo{width:auto;height:38px;aspect-ratio:1184/1247;flex:none;object-fit:contain;overflow:visible;image-rendering:pixelated;filter:drop-shadow(0 0 10px rgba(57,255,20,.35))}
/* CTA final: mascote grande e bem aproveitado */
.sc04-final-box{grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr)}
.sc04 .sc04-btn-dark{color:var(--soft)}
.sc04-final-mascot{position:relative;align-self:stretch;display:grid;place-items:center;min-height:430px}
.sc04-final-mascot:before{content:'';position:absolute;inset:2% -2%;background:radial-gradient(closest-side,rgba(3,22,6,.94) 58%,rgba(3,22,6,.6) 74%,transparent 82%);border-radius:46% 54% 52% 48%/44% 48% 52% 56%}
.sc04-final-box .sc04-final-mascot img{position:relative;width:min(540px,112%);max-height:none;object-fit:contain;filter:drop-shadow(0 34px 40px rgba(4,40,8,.5));}
@media(max-width:1020px){
 .sc04-prof{grid-template-columns:1fr}
 .sc04-prof-photo{min-height:480px}
 .sc04-final-box{grid-template-columns:1fr}
 .sc04-final-mascot{min-height:0;margin-top:8px}
 .sc04-final-box .sc04-final-mascot img{position:relative;right:auto;bottom:auto;width:min(340px,88vw);opacity:1}
}
@media(max-width:640px){
 .sc04-prof-photo{min-height:420px}
 .sc04-prof-creds{grid-template-columns:1fr}
 .sc04-prof-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .sc04-faq-answer p{padding-left:26px}
 .sc04-final-box .sc04-final-mascot img{width:min(300px,86vw)}
}
/* Play centralizado sobre imagens de vídeo (cards, trilha, Game House e atalhos no mesmo padrão) */
.sc04-course-media img{opacity:.72;transition:transform .6s,opacity .35s}
.sc04-course:hover .sc04-course-media img,.sc04-course:focus-within .sc04-course-media img{opacity:.95}
.sc04-media-play{position:absolute;inset:0;z-index:3;display:grid;place-items:center;width:100%;height:100%;border:0;background:none;cursor:pointer}
.sc04-media-play .sc04-play{position:relative;width:72px;height:72px;transition:transform .3s}
.sc04-media-play .sc04-play:before{content:'';position:absolute;inset:-9px;border-radius:50%;border:2px solid rgba(57,255,20,.55);animation:sc04-pulse 2.4s ease-out infinite}
.sc04-media-play:hover .sc04-play,.sc04-media-play:focus-visible .sc04-play{transform:scale(1.12)}
.sc04-media-play:focus-visible{outline:3px solid var(--green);outline-offset:-3px}
.sc04-browser{position:relative}
.sc04-browser img{opacity:.78;transition:opacity .35s}
.sc04-mock:hover .sc04-browser img,.sc04-mock:focus-within .sc04-browser img{opacity:.95}
.sc04-track-play{top:45px;height:calc(100% - 45px)}
@media(max-width:640px){
 .sc04-media-play .sc04-play{width:60px;height:60px}
}

/* ===== Faixa marquee: sempre deslizando e abaixo da primeira tela ===== */
.sc04 .sc04-marquee-track{animation-name:sc04-scroll!important;animation-duration:28s!important;animation-timing-function:linear!important;animation-iteration-count:infinite!important;animation-delay:0s!important;will-change:transform}
.sc04 section.sc04-hero{min-height:calc(100svh - var(--header-h) + 76px)}
/* Atalhos sobem e centralizam no hero, sem encostar no rodapé da primeira tela */
.sc04-shortcuts{margin-bottom:clamp(42px,6.5vh,72px)}
@media(max-width:1020px){
 .sc04 section.sc04-hero{min-height:calc(100svh - var(--header-h) + 76px)}
}
@media(max-width:640px){
 .sc04-mascot{width:min(246px,68vw)}
 .sc04-shortcuts{margin-top:18px;margin-bottom:34px}
}
`;

export default function Landing04() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoTarget, setVideoTarget] = useState<{ key: string; title: string; desc: string; course: Course | null } | null>(null);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mascotSrc, setMascotSrc] = useState<string | null>(null);
  const [professorSrc, setProfessorSrc] = useState<string | null>(null);
  const [hqImages, setHqImages] = useState<Record<string, string>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const coursesButtonRef = useRef<HTMLButtonElement>(null);
  const coursesWrapRef = useRef<HTMLDivElement>(null);
  const coursesCloseTimer = useRef<number | null>(null);

  const filteredCourses = useMemo(() => {
    const q = search.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return courses.filter((course) => {
      if (activeFilter !== "all" && course.key !== activeFilter) return false;
      if (!q) return true;
      const searchable = [course.title, course.desc, ...course.topics].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      return searchable.includes(q);
    });
  }, [activeFilter, search]);

  const closeModal = () => {
    setSelectedCourse(null);
    setVideoOpen(false);
    setVideoTarget(null);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  };

  const openCourse = (course: Course) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setVideoOpen(false);
    setSelectedCourse(course);
  };

  const openVideo = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedCourse(null);
    setVideoTarget(null);
    setVideoOpen(true);
  };

  const openCourseVideo = (course: Course) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedCourse(null);
    setVideoOpen(false);
    setVideoTarget({ key: course.key, title: course.title, desc: course.desc, course });
  };

  const openTrackVideo = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedCourse(null);
    setVideoOpen(false);
    setVideoTarget({
      key: "trilha",
      title: "Trilha Jogos + Design",
      desc: "Quem combina Desenvolvimento de Jogos com Design Gráfico aprende a programar a experiência e a desenhar o mundo dela — personagens, cenários, interfaces e a arte que divulga o jogo.",
      course: null,
    });
  };

  useEffect(() => {
    if (!selectedCourse && !videoOpen && !videoTarget) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalCloseRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selectedCourse, videoOpen, videoTarget]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (selectedCourse || videoOpen || videoTarget) { closeModal(); return; }
      if (coursesOpen) { setCoursesOpen(false); coursesButtonRef.current?.focus(); return; }
      if (searchOpen) { setSearchOpen(false); searchButtonRef.current?.focus(); return; }
      if (menuOpen) { setMenuOpen(false); burgerRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, searchOpen, selectedCourse, videoOpen, videoTarget, coursesOpen]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 24);
        setShowTop(y > 700);
        setProgress(max > 0 ? Math.min(y / max, 1) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["inicio", "cursos", "espaco", "experiencia", "contato"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-38% 0px -55% 0px" });
    sections.forEach((section) => spy.observe(section));

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.animationDelay = `${(Math.max(siblings, 0) % 4) * 70}ms`;
        el.classList.add("in");
        reveal.unobserve(el);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".sc04 .reveal").forEach((el) => reveal.observe(el));
    return () => { spy.disconnect(); reveal.disconnect(); };
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    let alive = true;
    import("@/assets/page04-mascot-4k").then((mod) => { if (alive) setMascotSrc(mod.default); }).catch(() => undefined);
    import("@/assets/page04-professor-hq").then((mod) => { if (alive) setProfessorSrc(mod.default); }).catch(() => undefined);
    Promise.all([
      import("@/assets/page04-games-hq"),
      import("@/assets/page04-design-hq"),
      import("@/assets/page04-computing-hq"),
      import("@/assets/page04-english-hq"),
      import("@/assets/page04-gamehouse-hq"),
    ]).then(([games, design, computing, english, gamehouse]) => {
      if (alive) setHqImages({ jogos: games.default, design: design.default, informatica: computing.default, ingles: english.default, gamehouse: gamehouse.default });
    }).catch(() => undefined);
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!coursesOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (coursesWrapRef.current && !coursesWrapRef.current.contains(event.target as Node)) setCoursesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [coursesOpen]);

  const scrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const jumpToCourses = (query = "") => {
    setSearch(query);
    setMenuOpen(false);
    window.setTimeout(() => document.getElementById("cursos")?.scrollIntoView({ behavior: scrollBehavior() }), 40);
  };

  const shortcutItems = [
    { course: courses[3], title: "Inglês", desc: "Conversação e games" },
    { course: courses[1], title: "Design Gráfico", desc: "Arte e identidade visual" },
    { course: courses[0], title: "Crie Jogos", desc: "Programação e criação" },
    { course: courses[2], title: "Informática", desc: "Computador sem medo" },
  ];

  const hqImage = (course: Course) => hqImages[course.key] || course.image;
  const gamehouseSrc = hqImages.gamehouse || page04GameHouse;

  const filters = [
    ["all", "Todos"], ["jogos", "Jogos"], ["design", "Design"],
    ["informatica", "Informática"], ["ingles", "Inglês"],
  ] as const;

  return (
    <div className="sc04">
      <style>{styles}</style>
      <a className="sc04-skip" href="#conteudo">Pular para o conteúdo</a>
      <div className="sc04-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
      <header className={`sc04-header ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap sc04-nav">
          <a href="#inicio" className="sc04-brand" aria-label="Slime Code início">
            <img className="sc04-logo" src={page04Logo} alt="Logomarca Slime Code" /><span>Slime<b>Code</b></span>
          </a>
          <nav className={`sc04-menu ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
            <a href="#inicio" className={activeSection === "inicio" ? "active" : ""} aria-current={activeSection === "inicio" ? "true" : undefined} onClick={() => setMenuOpen(false)}>Início</a>
            <div className="sc04-dropdown-wrap" ref={coursesWrapRef}
              onMouseEnter={() => { if (coursesCloseTimer.current) { window.clearTimeout(coursesCloseTimer.current); coursesCloseTimer.current = null; } if (window.innerWidth > 1020) setCoursesOpen(true); }}
              onMouseLeave={() => { if (window.innerWidth > 1020) { if (coursesCloseTimer.current) window.clearTimeout(coursesCloseTimer.current); coursesCloseTimer.current = window.setTimeout(() => setCoursesOpen(false), 220); } }}>
              <button ref={coursesButtonRef} type="button" className={`sc04-dropdown-btn ${activeSection === "cursos" ? "active" : ""}`}
                aria-haspopup="true" aria-expanded={coursesOpen} aria-controls="sc04-courses-dropdown"
                onClick={() => setCoursesOpen((v) => !v)}>
                Cursos <ChevronDown size={16} />
              </button>
              <div id="sc04-courses-dropdown" className={`sc04-dropdown ${coursesOpen ? "open" : ""}`} role="menu" aria-label="Cursos disponíveis">
                <Link to="/cursos/desenvolvimento-de-jogos" role="menuitem" onClick={() => { setCoursesOpen(false); setMenuOpen(false); }}>
                  <img src={hqImage(courses[0])} alt="" loading="lazy" /><span><strong>Desenvolvimento de Jogos</strong><small>Programação e criação de games</small></span><ArrowRight className="go" size={18} />
                </Link>
                <Link to="/cursos/design-grafico" role="menuitem" onClick={() => { setCoursesOpen(false); setMenuOpen(false); }}>
                  <img src={hqImage(courses[1])} alt="" loading="lazy" /><span><strong>Design Gráfico</strong><small>Arte e identidade visual</small></span><ArrowRight className="go" size={18} />
                </Link>
                <button type="button" role="menuitem" onClick={() => { setCoursesOpen(false); setMenuOpen(false); openCourse(courses[2]); }}>
                  <img src={hqImage(courses[2])} alt="" loading="lazy" /><span><strong>Informática Básica</strong><small>Computador sem medo</small></span><ArrowRight className="go" size={18} />
                </button>
                <button type="button" role="menuitem" onClick={() => { setCoursesOpen(false); setMenuOpen(false); openCourse(courses[3]); }}>
                  <img src={hqImage(courses[3])} alt="" loading="lazy" /><span><strong>Inglês</strong><small>Conversação e games</small></span><ArrowRight className="go" size={18} />
                </button>
              </div>
            </div>
            <a href="#espaco" className={activeSection === "espaco" ? "active" : ""} aria-current={activeSection === "espaco" ? "true" : undefined} onClick={() => setMenuOpen(false)}>Espaço</a>
            <a href="#experiencia" className={activeSection === "experiencia" ? "active" : ""} aria-current={activeSection === "experiencia" ? "true" : undefined} onClick={() => setMenuOpen(false)}>Experiência</a>
            <Link to="/loja" onClick={() => setMenuOpen(false)}>Loja</Link>
            <a href="#contato" className={activeSection === "contato" ? "active" : ""} aria-current={activeSection === "contato" ? "true" : undefined} onClick={() => setMenuOpen(false)}>Contatos</a>
            <Link to="/login" className="sc04-menu-cta" onClick={() => setMenuOpen(false)}>Área do aluno</Link>
          </nav>
          <div className="sc04-nav-actions">
            <button ref={searchButtonRef} className="sc04-icon-btn" onClick={() => setSearchOpen((v) => !v)} aria-label="Buscar cursos" aria-expanded={searchOpen} aria-controls="sc04-searchbar">
              <Search size={18} />
            </button>
            <Link to="/login" className="sc04-student">Área do aluno</Link>
            <button ref={burgerRef} className="sc04-icon-btn sc04-burger" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div id="sc04-searchbar" className={`sc04-searchbar ${searchOpen ? "open" : ""}`}>
          <div className="wrap sc04-search-inner">
            <Search size={19} />
            <input ref={searchInputRef} type="search" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") jumpToCourses(search); }} placeholder="Buscar: jogos, design, informática, inglês…" aria-label="Buscar cursos" autoComplete="off" />
            <button className="btn btn-green btn-sm" onClick={() => jumpToCourses(search)}>Buscar</button>
          </div>
          <div className="wrap sc04-search-hints">
            <span>Buscas rápidas:</span>
            {["jogos", "design", "informática", "inglês"].map((query) => (
              <button key={query} className="sc04-hint" onClick={() => jumpToCourses(query)}>{query[0].toUpperCase() + query.slice(1)}</button>
            ))}
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" className="sc04-hero">
          <div className="wrap">
            <div className="sc04-hero-grid">
              <div className="sc04-hero-copy">
                <span className="eyebrow">Curso de programação de jogos e design gráfico</span>
                <h1><span className="line">Desenvolvimento</span><span className="line">de <span className="highlight">jogos</span> e <span className="highlight">design</span></span></h1>
                <p className="sub">Aprenda a criar jogos e artes digitais do zero ao avançado, com projetos reais e mentores experientes<span className="sub-extra"> — em um espaço feito para quem ama tecnologia, arte e games</span>.</p>
                <div className="sc04-hero-ctas">
                  <a href="#cursos" className="btn btn-green">Nossos cursos <ArrowRight size={18} /></a>
                  <a href="#contato" className="btn btn-ghost">Entre em contato</a>
                </div>
                <div className="sc04-badges">
                  <span><Check size={17} /> Projetos reais desde o início</span>
                  <span><Check size={17} /> Mentores experientes</span>
                  <span><Check size={17} /> Do zero ao portfólio</span>
                </div>
              </div>
              <div className="sc04-mascot">
                {mascotSrc ? <img className="sc04-bobbing" src={mascotSrc} alt="Mascote Slime Code com notebook" fetchPriority="high" /> : <div className="sc04-mascot-loading" aria-hidden="true">Slime Code</div>}
                <div className="sc04-chip a"><Code2 size={20} /><span>Aprenda criando<small>Projetos desde a primeira aula</small></span></div>
                <div className="sc04-chip b"><Sparkles size={20} /><span>Ideias que viram realidade<small>Seu próximo projeto começa aqui</small></span></div>
              </div>
            </div>
            <div className="sc04-shortcuts" aria-label="Atalhos dos cursos">
              {shortcutItems.map((item) => (
                <div key={item.course.key} className="sc04-shortcut">
                  <img src={hqImage(item.course)} alt="" loading="lazy" decoding="async" />
                  <button type="button" className="sc04-shortcut-main" onClick={() => openCourse(item.course)} aria-label={`Ver detalhes do curso de ${item.course.title}`} />
                  <span className="sc04-shortcut-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
                  <span className="sc04-shortcut-in" aria-hidden="true">
                    <span><strong>{item.title}</strong><small>{item.desc}</small></span>
                  </span>
                  <button type="button" className="sc04-shortcut-play" onClick={() => openCourseVideo(item.course)} aria-label={`Assistir ao vídeo do curso de ${item.course.title}`}>
                    <Play size={21} fill="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="sc04-marquee">
            <div className="sc04-marquee-track">
              {[0,1,2,3].map((n) => <span key={n}>Curso de desenvolvimento de jogos <i>✦</i> Design gráfico <i>✦</i> Informática <i>✦</i> Inglês <i>✦</i> Game House <i>✦</i></span>)}
            </div>
          </div>
        </section>

        <section id="cursos">
          <div className="wrap">
            <div className="section-head reveal">
              <div><span className="eyebrow">Nossos cursos</span><h2>Escolha seu <span className="green">caminho</span></h2><p className="lead">Quatro trilhas para entrar no mundo da tecnologia e da criação — comece do zero, avance com projetos e saia com algo concreto para mostrar.</p></div>
              <a href="#contato" className="btn btn-ghost btn-sm">Tirar dúvidas <ArrowRight size={16} /></a>
            </div>
            <div className="sc04-filters" role="group" aria-label="Filtrar cursos">
              {filters.map(([key, label]) => (
                <button key={key} className="sc04-filter" aria-pressed={activeFilter === key} onClick={() => setActiveFilter(key)}>{label}</button>
              ))}
              <span className="sc04-results" aria-live="polite">{filteredCourses.length === 1 ? "Mostrando 1 curso" : `Mostrando ${filteredCourses.length} cursos`}</span>
            </div>
            <div className="sc04-courses">
              {filteredCourses.map((course) => (
                <article className="sc04-course reveal" key={course.key}>
                  <div className="sc04-course-media">
                    <img src={hqImage(course)} alt={course.alt} loading="lazy" />
                    <span className="sc04-tag">{course.tag}</span><span className="sc04-course-num">{course.num}</span>
                    <button type="button" className="sc04-media-play" onClick={() => openCourseVideo(course)} aria-label={`Assistir ao vídeo explicando o curso de ${course.title}`}>
                      <span className="sc04-play"><Play size={26} fill="currentColor" /></span>
                    </button>
                  </div>
                  <div className="sc04-course-body">
                    <h3>{course.title}</h3><p>{course.desc}</p>
                    <ul className="sc04-topics">{course.topics.map((topic) => <li key={topic}><Check size={17} /><span>{topic}</span></li>)}</ul>
                    <button className="sc04-course-link" onClick={() => openCourse(course)}>Conhecer o curso <span className="arrow"><ArrowRight size={18} /></span></button>
                  </div>
                </article>
              ))}
            </div>
            {filteredCourses.length === 0 && <p className="sc04-empty" style={{ display: "block" }}>Nenhum curso encontrado. Tente “jogos”, “design”, “informática” ou “inglês”.</p>}
          </div>
        </section>

        <section className="sc04-method">
          <div className="wrap">
            <div className="section-head reveal"><div><span className="eyebrow">Método Slime Code</span><h2>Aprenda <span className="green">fazendo</span></h2><p className="lead">Nada de só assistir: cada etapa coloca a mão na massa, até você apresentar um projeto de verdade.</p></div></div>
            <div className="sc04-steps">
              {[
                ["01","Descubra","Entenda os fundamentos com exemplos visuais, linguagem simples e desafios curtos que prendem a atenção."],
                ["02","Pratique","Exercícios guiados e mini-projetos em toda aula, com feedback de mentores enquanto você cria."],
                ["03","Crie","Transforme o que aprendeu em um projeto seu: um jogo, uma identidade visual, um documento profissional."],
                ["04","Apresente","Mostre o resultado, monte seu portfólio e celebre a conquista com a comunidade Slime Code."],
              ].map(([num,title,desc]) => <article className="sc04-step reveal" key={num}><span className="sc04-step-num">{num}</span><h3>{title}</h3><p>{desc}</p></article>)}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap sc04-track">
            <div>
              <span className="eyebrow">Trilha criativa</span>
              <h2>Jogos + Design:<br /><span className="green">crie o jogo inteiro</span></h2>
              <p className="lead">Quem combina Desenvolvimento de Jogos com Design Gráfico aprende a programar a experiência e a desenhar o mundo dela — personagens, cenários, interfaces e a arte que divulga o jogo.</p>
              <div className="sc04-track-points">
                <div className="sc04-track-point"><span className="sc04-track-ic"><Code2 size={22} /></span><div><strong>Programação do jogo</strong><span>Lógica, mecânicas, fases, inimigos e sistema de pontos funcionando de verdade.</span></div></div>
                <div className="sc04-track-point"><span className="sc04-track-ic"><Palette size={22} /></span><div><strong>Arte do jogo</strong><span>Personagens, cenários, telas e identidade visual com a sua assinatura criativa.</span></div></div>
                <div className="sc04-track-point"><span className="sc04-track-ic"><Trophy size={22} /></span><div><strong>Portfólio completo</strong><span>Um projeto jogável e apresentável para mostrar para amigos, família e futuras oportunidades.</span></div></div>
              </div>
              <button className="btn btn-green" onClick={() => openCourse(courses[0])}>Conhecer a trilha de jogos <ArrowRight size={18} /></button>
            </div>
            <div className="sc04-mock">
              <div className="sc04-browser"><div className="sc04-browser-bar"><i /><i /><i /><span>meu-primeiro-jogo.slimecode</span></div><img src={hqImage(courses[0])} alt="Projeto visual desenvolvido na Slime Code" loading="lazy" /><button type="button" className="sc04-media-play sc04-track-play" onClick={openTrackVideo} aria-label="Assistir ao vídeo explicando a trilha Jogos + Design"><span className="sc04-play"><Play size={26} fill="currentColor" /></span></button></div>
              <div className="sc04-code"><span className="c">// meu primeiro jogo</span><br /><span className="k">jogador</span>.pular()<br /><span className="k">se</span> (moedas == 10) {'{'}<br />&nbsp;&nbsp;nivel.desbloquear()<br />{'}'}</div>
              <div className="sc04-palette"><small>Paleta do projeto</small><div className="sc04-swatches"><i style={{background:"#39ff14"}} /><i style={{background:"#0a100a"}} /><i style={{background:"#f7fff4"}} /><i style={{background:"#8dff57"}} /></div></div>
            </div>
          </div>
        </section>

        <section id="espaco" className="sc04-gamehouse">
          <div className="wrap">
            <div className="section-head reveal"><div><span className="eyebrow">Espaço · Game House</span><h2>Mais que uma escola:<br /><span className="green">um ponto de encontro gamer</span></h2><p className="lead">Quando não está tendo aula, a Slime Code vira Game House: um espaço para jogar, relaxar e se divertir com a galera.</p></div></div>
            <div className="sc04-gh-hero">
              <img src={gamehouseSrc} alt="Interior original da Game House Slime Code" loading="lazy" />
              <div className="sc04-gh-content"><span className="eyebrow">Game House Slime Code</span><h2>Quando a aula termina,<br />o jogo continua</h2><p>PCs gamer, telão, arcade e um espaço pensado para jogar com os amigos — o mesmo lugar onde você aprende é onde a diversão acontece.</p><a href="#contato" className="btn btn-green">Quero conhecer o espaço <ArrowRight size={18} /></a></div>
              <button className="sc04-gh-play" onClick={openVideo}><span className="sc04-play"><Play size={28} fill="currentColor" /></span><span>Vídeo do espaço</span></button>
            </div>
            <div className="sc04-gh-cards">
              {[
                [<Monitor size={22} />,"PCs gamer","Estações preparadas para jogar com desempenho e conforto."],
                [<Gamepad2 size={22} />,"Telão & arcade","Partidas no telão e clássicos de fliperama para desafiar a galera."],
                [<Users size={22} />,"Jogar com amigos","Chame a turma, monte seu time e jogue lado a lado."],
                [<Trophy size={22} />,"Eventos & campeonatos","Encontros e disputas para testar suas habilidades."],
                [<Sparkles size={22} />,"Convivência","Um cantinho para relaxar, conversar e fazer novas amizades."],
              ].map(([icon,title,desc], index) => <article key={index} className="sc04-gh-card reveal"><span className="ic">{icon as ReactNode}</span><h3>{title as string}</h3><p>{desc as string}</p></article>)}
            </div>
            <div className="sc04-gallery" aria-label="Espaços para fotos e vídeos reais do espaço">
              <div className="sc04-slot reveal"><Video size={34} />Espaço para vídeo da game house<small>Tour pelo espaço, partidas e eventos</small></div>
              <div className="sc04-slot reveal"><ImageIcon size={34} />Foto real do espaço<small>Estações de jogo</small></div>
              <div className="sc04-slot reveal"><ImageIcon size={34} />Foto real do espaço<small>Galera jogando junta</small></div>
            </div>
          </div>
        </section>

        <section id="experiencia" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head reveal"><div><span className="eyebrow">Conheça seu professor</span><h2>Por que aprender <span className="green">aqui?</span></h2><p className="lead">Aprenda com quem vive isso: tecnologia, design e ensino de verdade, em um só lugar.</p></div></div>
            <div className="sc04-prof reveal">
              <figure className="sc04-prof-photo">
                {professorSrc ? <img src={professorSrc} alt="Professor Yuri Cardoso" loading="lazy" /> : <div className="sc04-prof-loading" aria-hidden="true">Slime Code</div>}
                <figcaption><strong>Professor Yuri Cardoso</strong><span>Desenvolvimento de Jogos · Design Gráfico · Informática Básica · História</span></figcaption>
              </figure>
              <div className="sc04-prof-body">
                <h3>Formação e experiência de quem ensina você</h3>
                <div className="sc04-prof-roles">
                  <span><Gamepad2 size={16} /> Professor de Desenvolvimento de Jogos</span>
                  <span><Palette size={16} /> Professor de Design Gráfico</span>
                  <span><Monitor size={16} /> Professor de Informática Básica</span>
                  <span><BookOpen size={16} /> Professor de História</span>
                </div>
                <div className="sc04-prof-creds">
                  <article><span className="ic"><GraduationCap size={22} /></span><div><strong>Pós-graduação em Desenvolvimento Full Stack</strong><p>Desenvolvimento completo de sistemas e aplicações.</p></div></article>
                  <article><span className="ic"><Award size={22} /></span><div><strong>Pós-graduação em Engenharia de Software</strong><p>Boas práticas para construir software com qualidade.</p></div></article>
                  <article><span className="ic"><BookOpen size={22} /></span><div><strong>Ciência da Computação e História</strong><p>Formação acadêmica nas duas áreas, com licenciatura em História.</p></div></article>
                  <article><span className="ic"><Brain size={22} /></span><div><strong>Neuropsicopedagogo</strong><p>Pós-graduação em Neuropsicopedagogia: ensino pensado para como cada aluno aprende.</p></div></article>
                </div>
                <div className="sc04-prof-stats">
                  <div><strong>4 anos</strong><span>ensinando Desenvolvimento de Jogos</span></div>
                  <div><strong>10+ anos</strong><span>de Design Gráfico</span></div>
                  <div><strong>200+</strong><span>alunos formados em Desenvolvimento de Jogos</span></div>
                  <div><strong>50+</strong><span>alunos formados em Design Gráfico</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-head reveal"><div><span className="eyebrow">Projetos & depoimentos</span><h2>Quem cria aqui, <span className="green">mostra aqui</span></h2><p className="lead">Espaço reservado para os jogos, artes e histórias reais dos alunos da Slime Code.</p></div></div>
            <div className="sc04-voices">
              {[
                ["Curso de Desenvolvimento de Jogos","Espaço para o depoimento real de um aluno e a foto ou vídeo do primeiro jogo que ele criou na Slime Code."],
                ["Curso de Design Gráfico","Espaço para mostrar uma arte, identidade visual ou portfólio criado durante o curso, com o relato de quem fez."],
                ["Informática Básica · Inglês","Espaço para histórias de quem perdeu o medo do computador ou destravou a conversação em inglês."],
              ].map(([title,desc]) => <article key={title} className="sc04-voice reveal"><div className="sc04-who"><span className="sc04-avatar"><Users size={22} /></span><div><strong>Foto e nome do aluno</strong><small>{title}</small></div></div><div className="sc04-stars">★★★★★</div><p>{desc}</p></article>)}
            </div>
          </div>
        </section>

        <section id="faq" className="sc04-faq-section">
          <div className="wrap sc04-faq-grid">
            <div className="sc04-faq-intro reveal"><span className="eyebrow">Perguntas frequentes</span><h2>Antes de <span className="green">começar</span></h2><p className="lead">As dúvidas mais comuns de quem está conhecendo a Slime Code — cursos, Game House e como se inscrever.</p>
              <div className="sc04-faq-support">
                <span className="ic"><MessageCircle size={24} /></span>
                <strong>Ainda tem dúvida?</strong>
                <p>Fale com a gente e tire qualquer pergunta antes de escolher seu curso ou conhecer o espaço.</p>
                <div className="sc04-faq-chips"><span>Cursos</span><span>Game House</span><span>Inscrição</span></div>
                <a href="#contato" className="btn btn-green">Falar com a Slime Code <ArrowRight size={16} /></a>
              </div>
            </div>
            <div>
              {faqs.map(([question,answer], index) => <article key={question} className={`sc04-faq-item reveal ${activeFaq === index ? "open" : ""}`}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span className="sc04-faq-num">{String(index + 1).padStart(2, "0")}</span><span className="sc04-faq-q">{question}</span><span className="sc04-faq-plus"><Plus size={18} /></span></button><div className="sc04-faq-answer"><div><p>{answer}</p></div></div></article>)}
            </div>
          </div>
        </section>

        <section id="contato" className="sc04-final">
          <div className="wrap">
            <div className="sc04-final-box">
              <div><span className="eyebrow" style={{color:"#07320b"}}>Sua próxima fase começa aqui</span><h2>Pronto para entrar no jogo?</h2><p>Escolha um curso, conheça o espaço e comece a criar. A próxima fase da sua história começa na Slime Code.</p><div className="sc04-final-ctas"><a href="#cursos" className="btn sc04-btn-dark">Ver cursos <ArrowRight size={18} /></a><a href="#espaco" className="btn sc04-btn-outline">Conhecer a Game House</a></div></div>
              {mascotSrc && <div className="sc04-final-mascot"><img className="sc04-bobbing" src={mascotSrc} alt="Mascote Slime Code de pele verde" loading="lazy" /></div>}
            </div>
          </div>
        </section>
      </main>

      <footer className="sc04-footer">
        <div className="wrap">
          <div className="sc04-foot-grid">
            <div><div className="sc04-brand"><img className="sc04-logo" src={page04Logo} alt="Logomarca Slime Code" /><span>Slime<b>Code</b></span></div><p>Escola de tecnologia e criação — e Game House. Aprenda a programar, desenhar, usar o computador e falar inglês em um espaço feito para jogar e criar.</p><div className="sc04-socials"><a href="https://instagram.com/slimecode" aria-label="Instagram Slime Code"><Instagram size={18} /></a><a href="mailto:contato@slimecode.com.br" aria-label="Enviar email"><Mail size={18} /></a></div></div>
            <div><h4>Cursos</h4><div className="sc04-foot-links"><a href="#cursos">Desenvolvimento de Jogos</a><a href="#cursos">Design Gráfico</a><a href="#cursos">Informática Básica</a><a href="#cursos">Inglês</a></div></div>
            <div><h4>Empresa</h4><div className="sc04-foot-links"><a href="#experiencia">Nosso método</a><a href="#espaco">Game House</a><Link to="/loja">Loja</Link><a href="#faq">Perguntas frequentes</a><Link to="/login">Área do aluno</Link></div></div>
            <div><h4>Contato</h4><div className="sc04-foot-links"><a href="tel:+5571981971680"><Phone size={15} /> &nbsp;71 98197-1680</a><a href="mailto:contato@slimecode.com.br"><Mail size={15} /> &nbsp;contato@slimecode.com.br</a><a href="https://instagram.com/slimecode"><Instagram size={15} /> &nbsp;@slimecode</a></div></div>
          </div>
          <div className="sc04-foot-bottom"><span>© {new Date().getFullYear()} Slime Code — Desenvolvimento de Jogos e Design</span><span>Aprenda · Crie · Jogue</span></div>
        </div>
      </footer>

      {(selectedCourse || videoOpen || videoTarget) && <div className="sc04-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
        <div className="sc04-modal" role="dialog" aria-modal="true" aria-label={selectedCourse?.title || (videoTarget ? `Vídeo: ${videoTarget.title}` : "Vídeo da Game House")}>
          {selectedCourse ? <>
            <div className="sc04-modal-media"><img src={hqImage(selectedCourse)} alt={selectedCourse.alt} /><span className="sc04-tag">{selectedCourse.tag}</span><button ref={modalCloseRef} className="sc04-modal-close" onClick={closeModal} aria-label="Fechar"><X size={20} /></button></div>
            <div className="sc04-modal-body"><span className="eyebrow">Curso Slime Code</span><h3>{selectedCourse.title}</h3><p>{selectedCourse.detail}</p><ul className="sc04-modal-list">{selectedCourse.learn.map((topic) => <li key={topic}><Check size={17} />{topic}</li>)}</ul><div className="sc04-modal-actions"><a href="#contato" className="btn btn-green" onClick={closeModal}>Quero me inscrever <ArrowRight size={17} /></a><a href="#cursos" className="btn btn-ghost" onClick={closeModal}>Ver outros cursos</a></div></div>
          </> : videoTarget ? <>
            {(() => {
              const embed = youtubeEmbedUrl(COURSE_YOUTUBE_IDS[videoTarget.key] || "");
              return embed ? (
                <div className="sc04-video-frame">
                  <button ref={modalCloseRef} className="sc04-modal-close" onClick={closeModal} aria-label="Fechar"><X size={20} /></button>
                  <iframe src={embed} title={`Vídeo: ${videoTarget.title}`} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                </div>
              ) : (
                <div className="sc04-video-soon">
                  <button ref={modalCloseRef} className="sc04-modal-close" onClick={closeModal} aria-label="Fechar"><X size={20} /></button>
                  <span className="sc04-play"><Play size={28} fill="currentColor" /></span>
                  <strong>Vídeo em breve</strong>
                  <p>Estamos preparando um vídeo explicando {videoTarget.course ? `o curso de ${videoTarget.title}` : "a trilha Jogos + Design"}, com motion design e edição personalizada. Volte em breve para assistir!</p>
                </div>
              );
            })()}
            <div className="sc04-modal-body"><span className="eyebrow">{videoTarget.course ? "Curso Slime Code" : "Trilha criativa"}</span><h3>{videoTarget.title}</h3><p>{videoTarget.desc}</p><div className="sc04-modal-actions">{videoTarget.course ? <button type="button" className="btn btn-green" onClick={() => openCourse(videoTarget.course as Course)}>Conhecer o curso <ArrowRight size={17} /></button> : <a href="#cursos" className="btn btn-green" onClick={closeModal}>Ver os cursos <ArrowRight size={17} /></a>}<a href="#contato" className="btn btn-ghost" onClick={closeModal}>Quero me inscrever</a></div></div>
          </> : <>
            <div className="sc04-video-slot"><button ref={modalCloseRef} className="sc04-modal-close" onClick={closeModal} aria-label="Fechar"><X size={20} /></button><span className="sc04-play"><Play size={28} fill="currentColor" /></span><div>Espaço para o vídeo da Game House<small>Tour pelo espaço, partidas e eventos entram aqui.</small></div></div>
            <div className="sc04-modal-body"><span className="eyebrow">Game House</span><h3>Quando a aula termina, o jogo continua</h3><p>PCs gamer, telão, arcade e espaço de convivência para jogar com os amigos fora dos horários de aula.</p><a href="#contato" className="btn btn-green" onClick={closeModal}>Quero conhecer o espaço</a></div>
          </>}
        </div>
      </div>}
      {showTop && (
        <button className="sc04-to-top" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}>
          <ArrowUp size={22} />
        </button>
      )}
    </div>
  );
}

function RocketIcon() {
  return <Zap size={24} />;
}
