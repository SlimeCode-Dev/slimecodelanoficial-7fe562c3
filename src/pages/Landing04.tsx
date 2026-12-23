import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Check, ChevronDown, Code2, Gamepad2, Globe, Image as ImageIcon,
  Laptop, Mail, MapPin, Menu, Monitor, Palette, PenTool, Play, Plus, Search,
  Sparkles, Trophy, Users, X, Zap, BookOpen, FileText, Instagram, Phone,
} from "lucide-react";

import heroCharacter from "@/assets/hero-character-reference.webp";
import courseGames from "@/assets/course-games.jpg";
import courseDesign from "@/assets/course-design.jpg";
import heroGraphic from "@/assets/hero-graphic.jpg";
import mascotGames from "@/assets/mascot-games.jpg";
import mascotDesign from "@/assets/mascot-design.jpg";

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
    image: courseGames,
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
    image: courseDesign,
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
    image: heroGraphic,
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
    image: mascotDesign,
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
.sc04-drop{display:grid;place-items:center;width:27px;height:33px;border-radius:62% 62% 62% 62%/82% 82% 40% 40%;background:linear-gradient(160deg,var(--soft),#16a30a);color:#04150a;font:700 .62rem 'JetBrains Mono',monospace;transform:rotate(-4deg);box-shadow:0 0 18px rgba(57,255,20,.35)}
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
`;

export default function Landing04() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = search.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (!q) return courses;
    return courses.filter((course) => {
      const searchable = [course.title, course.desc, ...course.topics].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      return searchable.includes(q);
    });
  }, [search]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCourse(null);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpToCourses = (query = "") => {
    setSearch(query);
    setSearchOpen(true);
    setMenuOpen(false);
    window.setTimeout(() => document.getElementById("cursos")?.scrollIntoView({ behavior: "smooth" }), 40);
  };

  const shortcutItems: { title: string; desc: string; icon: ReactNode; query: string }[] = [
    { title: "Programação", desc: "Lógica, código e criação", icon: <Code2 size={24} />, query: "jogos" },
    { title: "Game House", desc: "Aprenda e jogue no mesmo lugar", icon: <Gamepad2 size={24} />, query: "" },
    { title: "Inglês", desc: "Conversação e games", icon: <Globe size={24} />, query: "inglês" },
    { title: "Design Gráfico", desc: "Arte e identidade visual", icon: <Palette size={24} />, query: "design" },
  ];

  return (
    <div className="sc04">
      <style>{styles}</style>
      <header className="sc04-header">
        <div className="wrap sc04-nav">
          <a href="#inicio" className="sc04-brand" aria-label="Slime Code início">
            <span className="sc04-drop">SC</span><span>Slime<b>Code</b></span>
          </a>
          <nav className={`sc04-menu ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
            <a href="#cursos" onClick={() => setMenuOpen(false)}>Cursos</a>
            <a href="#espaco" onClick={() => setMenuOpen(false)}>Espaço</a>
            <a href="#experiencia" onClick={() => setMenuOpen(false)}>Experiência</a>
            <Link to="/loja" onClick={() => setMenuOpen(false)}>Loja</Link>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contatos</a>
          </nav>
          <div className="sc04-nav-actions">
            <button className="sc04-icon-btn" onClick={() => setSearchOpen((v) => !v)} aria-label="Buscar cursos" aria-expanded={searchOpen}>
              <Search size={18} />
            </button>
            <Link to="/login" className="sc04-student">Área do aluno</Link>
            <button className="sc04-icon-btn sc04-burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Abrir menu" aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div className={`sc04-searchbar ${searchOpen ? "open" : ""}`}>
          <div className="wrap sc04-search-inner">
            <Search size={19} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar jogos, design, informática ou inglês..." aria-label="Buscar cursos" />
            <button className="btn btn-green btn-sm" onClick={() => jumpToCourses(search)}>Buscar</button>
          </div>
        </div>
      </header>

      <main>
        <section id="inicio" className="sc04-hero">
          <div className="wrap">
            <div className="sc04-hero-grid">
              <div className="sc04-hero-copy">
                <span className="eyebrow">Curso de programação de jogos e design gráfico</span>
                <h1><span className="line">Desenvolvimento</span><span className="line">de <span className="highlight">jogos</span> e <span className="highlight">design</span></span></h1>
                <p className="sub">Aprenda a criar jogos e artes digitais do zero ao avançado, com projetos reais e mentores experientes — em um espaço feito para quem ama tecnologia, arte e games.</p>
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
                <img src={heroCharacter} alt="Mascote Slime Code com notebook" fetchPriority="high" />
                <div className="sc04-chip a"><Code2 size={20} /><span>Aprenda criando<small>Projetos desde a primeira aula</small></span></div>
                <div className="sc04-chip b"><Sparkles size={20} /><span>Ideias que viram realidade<small>Seu próximo projeto começa aqui</small></span></div>
              </div>
            </div>
            <div className="sc04-shortcuts">
              {shortcutItems.map((item) => (
                <button key={item.title} className="sc04-shortcut" onClick={() => item.query ? jumpToCourses(item.query) : document.getElementById("espaco")?.scrollIntoView({ behavior: "smooth" })}>
                  <span className="sc04-shortcut-icon">{item.icon}</span>
                  <span><strong>{item.title}</strong><small>{item.desc}</small></span>
                </button>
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
            <div className="section-head">
              <div><span className="eyebrow">Nossos cursos</span><h2>Escolha seu <span className="green">caminho</span></h2><p className="lead">Quatro trilhas para entrar no mundo da tecnologia e da criação — comece do zero, avance com projetos e saia com algo concreto para mostrar.</p></div>
              <a href="#contato" className="btn btn-ghost btn-sm">Tirar dúvidas <ArrowRight size={16} /></a>
            </div>
            <div className="sc04-courses">
              {filteredCourses.map((course) => (
                <article className="sc04-course" key={course.key}>
                  <div className="sc04-course-media">
                    <img src={course.image} alt={course.alt} loading="lazy" />
                    <span className="sc04-tag">{course.tag}</span><span className="sc04-course-num">{course.num}</span>
                  </div>
                  <div className="sc04-course-body">
                    <h3>{course.title}</h3><p>{course.desc}</p>
                    <ul className="sc04-topics">{course.topics.map((topic) => <li key={topic}><Check size={17} /><span>{topic}</span></li>)}</ul>
                    <button className="sc04-course-link" onClick={() => setSelectedCourse(course)}>Conhecer o curso <span className="arrow"><ArrowRight size={18} /></span></button>
                  </div>
                </article>
              ))}
            </div>
            {filteredCourses.length === 0 && <p className="sc04-empty" style={{ display: "block" }}>Nenhum curso encontrado. Tente “jogos”, “design”, “informática” ou “inglês”.</p>}
          </div>
        </section>

        <section className="sc04-method">
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Método Slime Code</span><h2>Aprenda <span className="green">fazendo</span></h2><p className="lead">Nada de só assistir: cada etapa coloca a mão na massa, até você apresentar um projeto de verdade.</p></div></div>
            <div className="sc04-steps">
              {[
                ["01","Descubra","Entenda os fundamentos com exemplos visuais, linguagem simples e desafios curtos que prendem a atenção."],
                ["02","Pratique","Exercícios guiados e mini-projetos em toda aula, com feedback de mentores enquanto você cria."],
                ["03","Crie","Transforme o que aprendeu em um projeto seu: um jogo, uma identidade visual, um documento profissional."],
                ["04","Apresente","Mostre o resultado, monte seu portfólio e celebre a conquista com a comunidade Slime Code."],
              ].map(([num,title,desc]) => <article className="sc04-step" key={num}><span className="sc04-step-num">{num}</span><h3>{title}</h3><p>{desc}</p></article>)}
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
              <button className="btn btn-green" onClick={() => setSelectedCourse(courses[0])}>Conhecer a trilha de jogos <ArrowRight size={18} /></button>
            </div>
            <div className="sc04-mock">
              <div className="sc04-browser"><div className="sc04-browser-bar"><i /><i /><i /><span>meu-primeiro-jogo.slimecode</span></div><img src={heroGraphic} alt="Projeto visual desenvolvido na Slime Code" loading="lazy" /></div>
              <div className="sc04-code"><span className="c">// meu primeiro jogo</span><br /><span className="k">jogador</span>.pular()<br /><span className="k">se</span> (moedas == 10) {'{'}<br />&nbsp;&nbsp;nivel.desbloquear()<br />{'}'}</div>
              <div className="sc04-palette"><small>Paleta do projeto</small><div className="sc04-swatches"><i style={{background:"#39ff14"}} /><i style={{background:"#0a100a"}} /><i style={{background:"#f7fff4"}} /><i style={{background:"#8dff57"}} /></div></div>
            </div>
          </div>
        </section>

        <section id="espaco" className="sc04-gamehouse">
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Espaço · Game House</span><h2>Mais que uma escola:<br /><span className="green">um ponto de encontro gamer</span></h2><p className="lead">Quando não está tendo aula, a Slime Code vira Game House: um espaço para jogar, relaxar e se divertir com a galera.</p></div></div>
            <div className="sc04-gh-hero">
              <img src={courseGames} alt="Ambiente de jogos e aprendizado da Slime Code" loading="lazy" />
              <div className="sc04-gh-content"><span className="eyebrow">Game House Slime Code</span><h2>Quando a aula termina,<br />o jogo continua</h2><p>PCs gamer, telão, arcade e um espaço pensado para jogar com os amigos — o mesmo lugar onde você aprende é onde a diversão acontece.</p><a href="#contato" className="btn btn-green">Quero conhecer o espaço <ArrowRight size={18} /></a></div>
              <button className="sc04-gh-play" onClick={() => setVideoOpen(true)}><span className="sc04-play"><Play size={28} fill="currentColor" /></span><span>Vídeo do espaço</span></button>
            </div>
            <div className="sc04-gh-cards">
              {[
                [<Monitor size={22} />,"PCs gamer","Estações preparadas para jogar com desempenho e conforto."],
                [<Gamepad2 size={22} />,"Telão & arcade","Partidas no telão e clássicos de fliperama para desafiar a galera."],
                [<Users size={22} />,"Jogar com amigos","Chame a turma, monte seu time e jogue lado a lado."],
                [<Trophy size={22} />,"Eventos & campeonatos","Encontros e disputas para testar suas habilidades."],
                [<Sparkles size={22} />,"Convivência","Um cantinho para relaxar, conversar e fazer novas amizades."],
              ].map(([icon,title,desc], index) => <article key={index} className="sc04-gh-card"><span className="ic">{icon as ReactNode}</span><h3>{title as string}</h3><p>{desc as string}</p></article>)}
            </div>
          </div>
        </section>

        <section id="experiencia">
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Experiência Slime Code</span><h2>Por que aprender <span className="green">aqui?</span></h2></div></div>
            <div className="sc04-bento">
              <article className="wide"><span className="ic"><RocketIcon /></span><h3>Projetos reais, não só teoria</h3><p>Você aprende construindo: jogos jogáveis, artes publicáveis, documentos prontos para o trabalho e conversas em inglês que acontecem de verdade.</p></article>
              <article className="tall"><span className="ic"><Users size={24} /></span><h3>Mentores experientes</h3><p>Quem ensina já cria, programa e projeta — e acompanha seu progresso de perto, tirando dúvidas no momento em que elas aparecem.</p><div className="big-word">Aprenda<br />criando</div></article>
              <article><span className="ic"><Gamepad2 size={24} /></span><h3>Comunidade gamer e criativa</h3><p>Turmas que viram time: colegas para jogar, criar e trocar ideias dentro e fora da aula.</p></article>
              <article><span className="ic"><ImageIcon size={24} /></span><h3>Portfólio para mostrar</h3><p>Termine cada trilha com trabalhos organizados para apresentar suas habilidades.</p></article>
              <article className="wide"><span className="ic"><Laptop size={24} /></span><h3>Aprender e jogar no mesmo endereço</h3><p>A Game House transforma a escola em ponto de encontro: depois da aula, o aprendizado continua na prática — e na diversão com os amigos.</p></article>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Projetos & depoimentos</span><h2>Quem cria aqui, <span className="green">mostra aqui</span></h2><p className="lead">Espaço reservado para os jogos, artes e histórias reais dos alunos da Slime Code.</p></div></div>
            <div className="sc04-voices">
              {[
                ["Curso de Desenvolvimento de Jogos","Espaço para o depoimento real de um aluno e a foto ou vídeo do primeiro jogo que ele criou na Slime Code."],
                ["Curso de Design Gráfico","Espaço para mostrar uma arte, identidade visual ou portfólio criado durante o curso, com o relato de quem fez."],
                ["Informática Básica · Inglês","Espaço para histórias de quem perdeu o medo do computador ou destravou a conversação em inglês."],
              ].map(([title,desc]) => <article key={title} className="sc04-voice"><div className="sc04-who"><span className="sc04-avatar"><Users size={22} /></span><div><strong>Foto e nome do aluno</strong><small>{title}</small></div></div><div className="sc04-stars">★★★★★</div><p>{desc}</p></article>)}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap sc04-faq-grid">
            <div><span className="eyebrow">Perguntas frequentes</span><h2>Antes de <span className="green">começar</span></h2><p className="lead">As dúvidas mais comuns de quem está conhecendo a Slime Code. Não achou a sua? Fale com a gente.</p><a href="#contato" className="btn btn-ghost btn-sm">Falar com a Slime Code <ArrowRight size={16} /></a></div>
            <div>
              {faqs.map(([question,answer], index) => <article key={question} className={`sc04-faq-item ${activeFaq === index ? "open" : ""}`}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}>{question}<span className="sc04-faq-plus"><Plus size={18} /></span></button><div className="sc04-faq-answer"><div><p>{answer}</p></div></div></article>)}
            </div>
          </div>
        </section>

        <section id="contato" className="sc04-final">
          <div className="wrap">
            <div className="sc04-final-box">
              <div><span className="eyebrow" style={{color:"#07320b"}}>Sua próxima fase começa aqui</span><h2>Pronto para entrar no jogo?</h2><p>Escolha um curso, conheça o espaço e comece a criar. A próxima fase da sua história começa na Slime Code.</p><div className="sc04-final-ctas"><a href="#cursos" className="btn sc04-btn-dark">Ver cursos <ArrowRight size={18} /></a><a href="#espaco" className="btn sc04-btn-outline">Conhecer a Game House</a></div></div>
              <img src={heroCharacter} alt="Mascote Slime Code" loading="lazy" />
            </div>
          </div>
        </section>
      </main>

      <footer className="sc04-footer">
        <div className="wrap">
          <div className="sc04-foot-grid">
            <div><div className="sc04-brand"><span className="sc04-drop">SC</span><span>Slime<b>Code</b></span></div><p>Escola de tecnologia e criação — e Game House. Aprenda a programar, desenhar, usar o computador e falar inglês em um espaço feito para jogar e criar.</p><div className="sc04-socials"><a href="https://instagram.com/slimecode" aria-label="Instagram Slime Code"><Instagram size={18} /></a><a href="mailto:contato@slimecode.com.br" aria-label="Enviar email"><Mail size={18} /></a></div></div>
            <div><h4>Cursos</h4><div className="sc04-foot-links"><a href="#cursos">Desenvolvimento de Jogos</a><a href="#cursos">Design Gráfico</a><a href="#cursos">Informática Básica</a><a href="#cursos">Inglês</a></div></div>
            <div><h4>Empresa</h4><div className="sc04-foot-links"><a href="#experiencia">Nosso método</a><a href="#espaco">Game House</a><Link to="/loja">Loja</Link><a href="#faq">Perguntas frequentes</a><Link to="/login">Área do aluno</Link></div></div>
            <div><h4>Contato</h4><div className="sc04-foot-links"><a href="tel:+5571981971680"><Phone size={15} /> &nbsp;71 98197-1680</a><a href="mailto:contato@slimecode.com.br"><Mail size={15} /> &nbsp;contato@slimecode.com.br</a><a href="https://instagram.com/slimecode"><Instagram size={15} /> &nbsp;@slimecode</a></div></div>
          </div>
          <div className="sc04-foot-bottom"><span>© {new Date().getFullYear()} Slime Code — Desenvolvimento de Jogos e Design</span><span>Aprenda · Crie · Jogue</span></div>
        </div>
      </footer>

      {(selectedCourse || videoOpen) && <div className="sc04-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) { setSelectedCourse(null); setVideoOpen(false); } }}>
        <div className="sc04-modal" role="dialog" aria-modal="true" aria-label={selectedCourse?.title || "Vídeo da Game House"}>
          {selectedCourse ? <>
            <div className="sc04-modal-media"><img src={selectedCourse.image} alt={selectedCourse.alt} /><span className="sc04-tag">{selectedCourse.tag}</span><button className="sc04-modal-close" onClick={() => setSelectedCourse(null)} aria-label="Fechar"><X size={20} /></button></div>
            <div className="sc04-modal-body"><span className="eyebrow">Curso Slime Code</span><h3>{selectedCourse.title}</h3><p>{selectedCourse.detail}</p><ul className="sc04-modal-list">{selectedCourse.learn.map((topic) => <li key={topic}><Check size={17} />{topic}</li>)}</ul><a href="#contato" className="btn btn-green" onClick={() => setSelectedCourse(null)}>Quero me inscrever <ArrowRight size={17} /></a></div>
          </> : <>
            <div className="sc04-video-slot"><button className="sc04-modal-close" onClick={() => setVideoOpen(false)} aria-label="Fechar"><X size={20} /></button><span className="sc04-play"><Play size={28} fill="currentColor" /></span><div>Espaço para o vídeo da Game House<small>Tour pelo espaço, partidas e eventos entram aqui.</small></div></div>
            <div className="sc04-modal-body"><span className="eyebrow">Game House</span><h3>Quando a aula termina, o jogo continua</h3><p>PCs gamer, telão, arcade e espaço de convivência para jogar com os amigos fora dos horários de aula.</p><a href="#contato" className="btn btn-green" onClick={() => setVideoOpen(false)}>Quero conhecer o espaço</a></div>
          </>}
        </div>
      </div>}
    </div>
  );
}

function RocketIcon() {
  return <Zap size={24} />;
}
