import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Brain, Check, ChevronDown,
  Gamepad2, GraduationCap, Instagram, Laptop, Mail, Menu, Monitor,
  Palette, Play, Sparkles, Target, Trophy, Users, X, Zap,
  type LucideIcon,
} from "lucide-react";
import page04Logo from "@/assets/page04-logo";
import { COURSE_YOUTUBE_IDS, youtubeEmbedUrl } from "@/data/courseVideos";

export interface CourseLevel {
  title: string;
  mission: string;
  xp: string;
  points: string[];
}

export interface CourseTool {
  name: string;
  desc: string;
}

export interface CoursePageData {
  /** chave do vídeo em COURSE_YOUTUBE_IDS: jogos | design | informatica | ingles */
  videoKey: string;
  /** rota da página, ex.: /cursos/desenvolvimento-de-jogos */
  route: string;
  num: string;
  tag: string;
  title: string;
  /** parte do título destacada em verde */
  highlight: string;
  tagline: string;
  intro: string;
  chips: string[];
  Icon: LucideIcon;
  /** imagem de reserva (leve) enquanto a HQ carrega */
  fallbackImage: string;
  imageAlt: string;
  /** módulo HQ (data URI) carregado via dynamic import */
  loadHqImage: () => Promise<{ default: string }>;
  levels: CourseLevel[];
  projects: { title: string; desc: string }[];
  audience: string[];
  how: { title: string; desc: string }[];
  toolsHeading: string;
  tools: CourseTool[];
  faq: [string, string][];
}

const ALL_COURSES = [
  { videoKey: "jogos", route: "/cursos/desenvolvimento-de-jogos", num: "01", title: "Desenvolvimento de Jogos", desc: "Lógica, programação e seu primeiro game jogável.", Icon: Gamepad2 },
  { videoKey: "design", route: "/cursos/design-grafico", num: "02", title: "Design Gráfico", desc: "Artes, identidade visual e portfólio criativo.", Icon: Palette },
  { videoKey: "informatica", route: "/cursos/informatica-basica", num: "03", title: "Informática Básica", desc: "Computador sem medo, do zero à confiança.", Icon: Monitor },
  { videoKey: "ingles", route: "/cursos/ingles", num: "04", title: "Inglês", desc: "Conversação de verdade, com vocabulário de games.", Icon: BookOpen },
] as const;

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');
.cd{--bg:#040604;--bg2:#070b07;--panel:#0b110b;--panel2:#101810;--green:#39ff14;--soft:#8dff57;--muted:#a9bda6;--line:rgba(141,255,87,.16);background:var(--bg);color:#f7fff4;font-family:Archivo,Arial,sans-serif;min-height:100vh;overflow-x:hidden}
.cd *{box-sizing:border-box;min-width:0}
.cd img{display:block;max-width:100%}
.cd a{color:inherit;text-decoration:none}
.cd button{font:inherit;cursor:pointer}
.cd :focus-visible{outline:2px solid var(--green);outline-offset:4px}
.cd .wrap{width:min(1400px,100%);margin-inline:auto;padding-inline:clamp(18px,2.8vw,48px)}
.cd h1,.cd h2,.cd .display{font-family:Anton,'Arial Narrow',sans-serif;font-weight:400;letter-spacing:.01em;text-transform:uppercase;line-height:.98;margin:0}
.cd h2{font-size:clamp(2rem,4.6vw,3.4rem)}
.cd .green{color:var(--green)}
.cd .eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--soft);font:700 .72rem/1.5 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
.cd .eyebrow:before{content:'';width:9px;height:11px;background:var(--green);border-radius:60% 60% 60% 60%/80% 80% 45% 45%;box-shadow:0 0 14px rgba(57,255,20,.8)}
.cd .lead{max-width:62ch;color:var(--muted);font-size:1.05rem;line-height:1.65}
.cd section{position:relative;padding:clamp(64px,8vw,110px) 0}
.cd .section-head{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:22px;margin-bottom:42px}
.cd .section-head .lead{margin:14px 0 0}
.cd .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:14px 26px;border:0;border-radius:15px;font-size:.96rem;font-weight:800;transition:transform .25s,box-shadow .25s,background .25s}
.cd .btn:hover{transform:translateY(-3px)}
.cd .btn-green{background:linear-gradient(160deg,var(--soft),var(--green) 55%,#22d80d);color:#04150a;box-shadow:0 10px 34px rgba(57,255,20,.24)}
.cd .btn-green:hover{box-shadow:0 18px 44px rgba(57,255,20,.38)}
.cd .btn-ghost{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.22);color:#f7fff4}
.cd .btn-ghost:hover{border-color:var(--green);color:var(--soft)}
@keyframes cd-bob{0%,100%{transform:translateY(-14px)}50%{transform:translateY(14px)}}
.cd-bobbing{animation-name:cd-bob!important;animation-duration:2.8s!important;animation-timing-function:ease-in-out!important;animation-iteration-count:infinite!important;will-change:transform}
@keyframes cd-pulse{0%{box-shadow:0 0 0 0 rgba(57,255,20,.45)}70%{box-shadow:0 0 0 22px rgba(57,255,20,0)}100%{box-shadow:0 0 0 0 rgba(57,255,20,0)}}
.cd-play{display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:var(--green);color:#04150a;animation:cd-pulse 2.2s ease-out infinite;transition:transform .25s}
.cd-media-play{position:absolute;inset:0;display:grid;place-items:center;width:100%;height:100%;border:0;background:transparent;padding:0}
.cd-media-play:hover .cd-play,.cd-media-play:focus-visible .cd-play{transform:scale(1.1)}
/* header */
.cd-header{position:sticky;top:0;z-index:50;border-bottom:1px solid var(--line);background:rgba(4,8,4,.92);backdrop-filter:blur(16px)}
.cd-nav{display:flex;align-items:center;gap:28px;min-height:76px}
.cd-brand{display:flex;align-items:center;gap:10px;font-size:1.5rem;font-weight:900;letter-spacing:-.04em;white-space:nowrap;flex:none}
.cd-brand b{color:var(--green)}
.cd-logo{height:38px;width:auto;aspect-ratio:1184/1247;object-fit:contain;overflow:visible;flex:none;image-rendering:pixelated;filter:drop-shadow(0 0 10px rgba(57,255,20,.35))}
.cd-menu{display:flex;align-items:center;gap:4px;margin-left:auto}
.cd-menu a{display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:12px 18px;border-radius:999px;color:#dcebda;font-size:.97rem;font-weight:600;transition:.2s}
.cd-menu a:hover{background:rgba(57,255,20,.1);color:var(--soft)}
.cd-menu a.active{color:var(--soft);background:rgba(57,255,20,.14);box-shadow:inset 0 0 0 1px rgba(57,255,20,.35)}
.cd-student{padding:12px 19px;border-radius:999px;background:var(--green);color:#04150a;font-size:.86rem;font-weight:900;flex:none}
.cd-burger{display:none;margin-left:auto;width:46px;height:46px;place-items:center;border:1px solid var(--line);border-radius:13px;background:rgba(255,255,255,.03);color:white}
/* hero */
.cd-hero{padding:clamp(44px,6vw,84px) 0 clamp(56px,7vw,96px);overflow:hidden;background:radial-gradient(900px 520px at 84% 12%,rgba(57,255,20,.16),transparent 62%),radial-gradient(700px 460px at 2% 80%,rgba(57,255,20,.07),transparent 60%),linear-gradient(180deg,#050805,var(--bg2))}
.cd-back{display:inline-flex;align-items:center;gap:8px;color:var(--muted);font-weight:700;font-size:.92rem;margin-bottom:34px;transition:.2s}
.cd-back:hover{color:var(--soft)}
.cd-hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(36px,5vw,72px);align-items:center}
.cd-hero h1{font-size:clamp(1.9rem,9vw,3.65rem);margin:20px 0 18px;overflow-wrap:break-word}
.cd-hero h1 .highlight{color:var(--green);text-shadow:0 0 34px rgba(57,255,20,.35)}
.cd-tagline{max-width:54ch;margin:0;color:#cfdfca;font-size:clamp(1.02rem,1.6vw,1.2rem);line-height:1.65}
.cd-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.cd-chips span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid rgba(57,255,20,.4);border-radius:999px;background:rgba(57,255,20,.08);color:var(--soft);font-size:.86rem;font-weight:800}
.cd-hero-ctas{display:flex;flex-wrap:wrap;gap:13px;margin-top:32px}
.cd-hero-media{position:relative}
.cd-hero-frame{position:relative;overflow:hidden;border:1px solid rgba(57,255,20,.35);border-radius:30px;box-shadow:0 40px 90px rgba(0,0,0,.55),0 0 70px rgba(57,255,20,.14)}
.cd-hero-frame img{width:100%;aspect-ratio:4/3;object-fit:cover;opacity:.78;transition:opacity .35s,transform .6s}
.cd-hero-frame:hover img{opacity:.95;transform:scale(1.03)}
.cd-hero-frame .cd-tag{position:absolute;top:18px;left:18px;padding:8px 14px;border-radius:999px;background:var(--green);color:#04150a;font-size:.78rem;font-weight:900;text-transform:uppercase;letter-spacing:.06em}
.cd-hero-frame .cd-num{position:absolute;top:14px;right:20px;color:transparent;font:2.6rem/1 Anton,sans-serif;-webkit-text-stroke:1.4px var(--soft)}
.cd-hero-mascot{position:absolute;left:-46px;bottom:-38px;width:170px;filter:drop-shadow(0 24px 30px rgba(0,0,0,.6));pointer-events:none}
.cd-video-hint{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);padding:8px 16px;border-radius:999px;background:rgba(3,8,3,.82);border:1px solid rgba(57,255,20,.4);color:var(--soft);font-size:.82rem;font-weight:800;white-space:nowrap;backdrop-filter:blur(6px)}
/* níveis gamificados */
.cd-levels{display:grid;gap:18px}
.cd-level{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,3.5vw,44px);align-items:center;padding:clamp(26px,3.5vw,40px);border:1px solid var(--line);border-radius:26px;background:linear-gradient(160deg,var(--panel2),var(--panel));transition:border-color .3s,transform .3s}
.cd-level:hover{border-color:rgba(57,255,20,.5);transform:translateY(-3px)}
.cd-level-badge{display:grid;place-items:center;width:96px;height:96px;border-radius:24px;background:rgba(57,255,20,.1);border:1px solid rgba(57,255,20,.4);color:var(--green);text-align:center}
.cd-level-badge small{display:block;font:700 .62rem 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--soft)}
.cd-level-badge strong{display:block;font:2.2rem/1 Anton,sans-serif}
.cd-level h3{margin:0 0 8px;font-size:1.45rem;font-weight:900}
.cd-level .mission{margin:0;color:var(--muted);line-height:1.62}
.cd-xp{margin-top:16px}
.cd-xp-top{display:flex;justify-content:space-between;font:700 .72rem 'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--soft);margin-bottom:7px}
.cd-xp-bar{height:10px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
.cd-xp-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#22d80d,var(--green),var(--soft));box-shadow:0 0 16px rgba(57,255,20,.55)}
.cd-level-points{list-style:none;margin:0;padding:0;display:grid;gap:11px}
.cd-level-points li{display:flex;gap:11px;align-items:flex-start;color:#dcebda;line-height:1.5}
.cd-level-points svg{flex:none;margin-top:2px;color:var(--green)}
/* projetos / audiência / como funciona */
.cd-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.cd-card{padding:30px;border:1px solid var(--line);border-radius:24px;background:linear-gradient(165deg,var(--panel2),var(--panel));transition:border-color .3s,transform .3s}
.cd-card:hover{border-color:rgba(57,255,20,.5);transform:translateY(-4px)}
.cd-card .ic{display:grid;place-items:center;width:54px;height:54px;border-radius:16px;background:var(--green);color:#04150a;box-shadow:0 14px 30px rgba(57,255,20,.3);margin-bottom:18px}
.cd-card h3{margin:0 0 9px;font-size:1.22rem;font-weight:900}
.cd-card p{margin:0;color:var(--muted);line-height:1.62}
.cd-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.cd-panel{padding:clamp(28px,3.5vw,42px);border:1px solid var(--line);border-radius:26px;background:linear-gradient(160deg,var(--panel2),var(--panel))}
.cd-panel h3{display:flex;align-items:center;gap:12px;margin:0 0 22px;font-size:1.4rem;font-weight:900}
.cd-panel h3 svg{color:var(--green)}
.cd-checks{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.cd-checks li{display:flex;gap:12px;align-items:flex-start;color:#dcebda;line-height:1.55}
.cd-checks svg{flex:none;margin-top:2px;color:var(--green)}
.cd-steps{display:grid;gap:18px}
.cd-step{display:flex;gap:16px;align-items:flex-start}
.cd-step-num{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;border:1px solid rgba(57,255,20,.45);background:rgba(57,255,20,.1);color:var(--green);font:1.05rem Anton,sans-serif}
.cd-step strong{display:block;margin-bottom:4px}
.cd-step span{color:var(--muted);line-height:1.55}
/* ferramentas */
.cd-tools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.cd-tool{padding:28px;border:1px solid var(--line);border-radius:24px;background:rgba(255,255,255,.025);transition:border-color .3s,transform .3s}
.cd-tool:hover{border-color:rgba(57,255,20,.5);transform:translateY(-4px)}
.cd-tool h3{margin:0 0 10px;color:var(--green);font:1.3rem Anton,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.cd-tool p{margin:0;color:var(--muted);line-height:1.62;font-size:.96rem}
/* professor */
.cd-prof{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);overflow:hidden;border:1px solid rgba(57,255,20,.28);border-radius:32px;background:linear-gradient(150deg,#0d170c,#070b07 60%);box-shadow:0 40px 90px rgba(0,0,0,.5)}
.cd-prof-photo{position:relative;margin:0;min-height:520px}
.cd-prof-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 32%}
.cd-prof-photo:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 52%,rgba(3,8,3,.88))}
.cd-prof-photo figcaption{position:absolute;z-index:1;left:26px;right:26px;bottom:24px;display:grid;gap:4px}
.cd-prof-photo figcaption strong{font-size:1.5rem;font-weight:900}
.cd-prof-photo figcaption span{color:var(--soft);font-size:.88rem;font-weight:700}
.cd-prof-body{padding:clamp(30px,4vw,52px)}
.cd-prof-body h3{margin:0 0 18px;font-size:clamp(1.5rem,2.4vw,2rem);font-weight:900;line-height:1.15}
.cd-prof-body>p{color:var(--muted);line-height:1.65;margin:0 0 24px}
.cd-prof-roles{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.cd-prof-roles span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid rgba(57,255,20,.4);border-radius:999px;background:rgba(57,255,20,.08);color:var(--soft);font-size:.86rem;font-weight:800}
.cd-prof-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.cd-prof-stats strong{display:block;color:var(--green);font:clamp(1.6rem,2.6vw,2.3rem)/1 Anton,sans-serif}
.cd-prof-stats span{display:block;margin-top:7px;color:var(--muted);font-size:.83rem;font-weight:650;line-height:1.45}
/* faq */
.cd-faq{display:grid;gap:12px;max-width:920px}
.cd-faq-item{overflow:hidden;border:1px solid var(--line);border-radius:18px;background:var(--panel)}
.cd-faq-item button{display:flex;align-items:center;justify-content:space-between;gap:15px;width:100%;min-height:65px;padding:17px 20px;border:0;background:none;color:white;text-align:left;font-weight:850}
.cd-faq-plus{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:rgba(57,255,20,.12);color:var(--green);transition:.25s}
.cd-faq-item.open .cd-faq-plus{transform:rotate(45deg);background:var(--green);color:#04150a}
.cd-faq-answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.cd-faq-item.open .cd-faq-answer{grid-template-rows:1fr}
.cd-faq-answer>div{overflow:hidden}
.cd-faq-answer p{margin:0;padding:0 20px 21px;color:var(--muted);line-height:1.65}
/* outros cursos */
.cd-others{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.cd-other{display:block;padding:28px;border:1px solid var(--line);border-radius:24px;background:linear-gradient(165deg,var(--panel2),var(--panel));transition:border-color .3s,transform .3s}
.cd-other:hover{border-color:rgba(57,255,20,.55);transform:translateY(-4px)}
.cd-other .top{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.cd-other .ic{display:grid;place-items:center;width:50px;height:50px;border-radius:15px;background:rgba(57,255,20,.12);color:var(--green)}
.cd-other .num{color:transparent;font:1.8rem/1 Anton,sans-serif;-webkit-text-stroke:1.2px var(--green)}
.cd-other h3{margin:0 0 8px;font-size:1.2rem;font-weight:900}
.cd-other p{margin:0 0 16px;color:var(--muted);line-height:1.55}
.cd-other .go{display:inline-flex;align-items:center;gap:8px;color:var(--soft);font-weight:850}
/* cta final + footer */
.cd-final-box{position:relative;display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);gap:40px;align-items:center;overflow:hidden;padding:clamp(42px,6vw,80px);border-radius:36px;background:linear-gradient(135deg,var(--soft),var(--green) 48%,#1fc40c);color:#04150a}
.cd-final-box h2{font-size:clamp(2.5rem,5.2vw,4.6rem)}
.cd-final-box p{max-width:52ch;color:#0a2d12;font-size:1.08rem;font-weight:650;line-height:1.65}
.cd-final-ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.cd-btn-dark{background:#04150a;color:var(--soft)}
.cd-btn-outline{background:transparent;border:2px solid rgba(4,21,10,.55);color:#04150a}
.cd-final-mascot{position:relative;display:grid;place-items:center;min-height:400px}
.cd-final-mascot:before{content:'';position:absolute;inset:2% -2%;background:radial-gradient(closest-side,rgba(3,22,6,.94) 58%,rgba(3,22,6,.6) 74%,transparent 82%);border-radius:46% 54% 52% 48%/44% 48% 52% 56%}
.cd-final-mascot img{position:relative;width:min(520px,112%);object-fit:contain;filter:drop-shadow(0 34px 40px rgba(4,40,8,.5))}
.cd-footer{border-top:1px solid var(--line);background:#030503;padding:64px 0 34px}
.cd-foot-grid{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,.7fr));gap:40px}
.cd-footer p{color:var(--muted);line-height:1.65;max-width:42ch}
.cd-footer h4{margin:0 0 16px;font-size:.95rem;text-transform:uppercase;letter-spacing:.08em}
.cd-footer ul{list-style:none;margin:0;padding:0;display:grid;gap:11px}
.cd-footer ul a{color:var(--muted);font-weight:600;transition:.2s}
.cd-footer ul a:hover{color:var(--soft)}
.cd-socials{display:flex;gap:10px;margin-top:20px}
.cd-socials a{display:grid;place-items:center;width:41px;height:41px;border:1px solid var(--line);border-radius:50%;color:white;transition:.2s}
.cd-socials a:hover{border-color:var(--green);color:var(--green)}
.cd-foot-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:48px;padding-top:24px;border-top:1px solid var(--line);color:var(--muted);font-size:.88rem}
/* modal vídeo */
.cd-modal-backdrop{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.82);backdrop-filter:blur(8px)}
.cd-modal{position:relative;width:min(880px,100%);max-height:92vh;overflow:auto;border:1px solid rgba(57,255,20,.4);border-radius:28px;background:#070b07;box-shadow:0 50px 120px rgba(0,0,0,.7)}
.cd-modal-close{position:absolute;top:14px;right:14px;z-index:2;display:grid;place-items:center;width:43px;height:43px;border:0;border-radius:50%;background:rgba(3,8,3,.88);color:white}
.cd-video-frame{position:relative;aspect-ratio:16/9;background:#000}
.cd-video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.cd-video-soon{display:grid;place-items:center;gap:14px;min-height:340px;padding:44px 28px;text-align:center;background:radial-gradient(circle at 50% 42%,rgba(57,255,20,.16),transparent 45%),#030503}
.cd-video-soon strong{font-size:1.6rem;font-weight:900}
.cd-video-soon p{margin:0;max-width:52ch;color:var(--muted);line-height:1.65}
.cd-modal-body{padding:30px clamp(24px,4vw,42px) 38px}
.cd-modal-body h3{margin:12px 0 10px;font-size:1.7rem;font-weight:900}
.cd-modal-body p{margin:0;color:var(--muted);line-height:1.65}
.cd-modal-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
@media(prefers-reduced-motion:reduce){
 .cd *, .cd *:before,.cd *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
 .cd .cd-bobbing{animation-name:cd-bob!important;animation-duration:2.8s!important;animation-timing-function:ease-in-out!important;animation-iteration-count:infinite!important}
 .cd .cd-play{animation-name:cd-pulse!important;animation-duration:2.2s!important;animation-iteration-count:infinite!important}
}
@media(max-width:1020px){
 .cd-hero-grid{grid-template-columns:1fr}
 .cd-hero-mascot{left:auto;right:-8px;width:132px}
 .cd-cards,.cd-tools,.cd-others{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cd-prof{grid-template-columns:1fr}
 .cd-prof-photo{min-height:460px}
 .cd-final-box{grid-template-columns:1fr}
 .cd-final-mascot{min-height:0}
 .cd-final-mascot img{width:min(340px,88vw)}
 .cd-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cd-menu{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:4px;padding:16px clamp(18px,2.8vw,48px) 22px;background:rgba(4,8,4,.98);border-bottom:1px solid var(--line)}
 .cd-menu.open{display:flex}
 .cd-menu a{min-height:52px}
 .cd-burger{display:grid}
 .cd-student{display:none}
}
@media(max-width:680px){
 .cd-level{grid-template-columns:1fr}
 .cd-level-badge{width:84px;height:84px}
 .cd-cards,.cd-tools,.cd-others,.cd-split{grid-template-columns:1fr}
 .cd-prof-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cd-prof-photo{min-height:400px}
 .cd-play{width:68px;height:68px}
 .cd-hero-mascot{width:104px;bottom:-26px}
 .cd-final-ctas .btn{flex:1}
 .cd-foot-grid{grid-template-columns:1fr}
 .cd-brand{font-size:1.3rem}
}
`;

const PROJECT_ICONS = [Trophy, Sparkles, Target, Zap, Award, Gamepad2];

export default function CourseDetail({ course }: { course: CoursePageData }) {
  const [hqSrc, setHqSrc] = useState<string | null>(null);
  const [mascotSrc, setMascotSrc] = useState<string | null>(null);
  const [professorSrc, setProfessorSrc] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${course.title} | Slime Code`;
  }, [course.title]);

  useEffect(() => {
    let alive = true;
    course.loadHqImage().then((mod) => { if (alive) setHqSrc(mod.default); }).catch(() => undefined);
    import("@/assets/page04-mascot-4k").then((mod) => { if (alive) setMascotSrc(mod.default); }).catch(() => undefined);
    import("@/assets/page04-professor-hq").then((mod) => { if (alive) setProfessorSrc(mod.default); }).catch(() => undefined);
    return () => { alive = false; };
  }, [course]);

  useEffect(() => {
    if (!videoOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") closeVideo(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen]);

  const openVideo = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setVideoOpen(true);
  };
  const closeVideo = () => {
    setVideoOpen(false);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  };

  const embed = youtubeEmbedUrl(COURSE_YOUTUBE_IDS[course.videoKey] || "");
  const others = ALL_COURSES.filter((c) => c.videoKey !== course.videoKey);
  const titleBefore = course.title.replace(course.highlight, "").trim();

  return (
    <div className="cd">
      <style>{styles}</style>
      <header className="cd-header">
        <div className="wrap cd-nav">
          <Link to="/" className="cd-brand" aria-label="Slime Code — página inicial">
            <img className="cd-logo" src={page04Logo} alt="Logomarca Slime Code" />
            <span>Slime<b>Code</b></span>
          </Link>
          <button
            type="button"
            className="cd-burger"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`cd-menu ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
            <Link to="/" onClick={() => setMenuOpen(false)}>Início</Link>
            <Link to="/#cursos" className="active" aria-current="page" onClick={() => setMenuOpen(false)}>
              Cursos <ChevronDown size={16} />
            </Link>
            <Link to="/#espaco" onClick={() => setMenuOpen(false)}>Game House</Link>
            <Link to="/loja" onClick={() => setMenuOpen(false)}>Loja</Link>
            <Link to="/#contato" onClick={() => setMenuOpen(false)}>Contatos</Link>
          </nav>
          <Link to="/login" className="cd-student">Área do aluno</Link>
        </div>
      </header>

      <main>
        {/* HERO DO CURSO */}
        <section className="cd-hero">
          <div className="wrap">
            <Link to="/#cursos" className="cd-back"><ArrowLeft size={17} /> Voltar para os cursos</Link>
            <div className="cd-hero-grid">
              <div>
                <span className="eyebrow">Curso {course.num} · Slime Code</span>
                <h1>{titleBefore} <span className="highlight">{course.highlight}</span></h1>
                <p className="cd-tagline">{course.tagline}</p>
                <div className="cd-chips">
                  {course.chips.map((chip) => (
                    <span key={chip}><Check size={15} /> {chip}</span>
                  ))}
                </div>
                <div className="cd-hero-ctas">
                  <Link to="/#contato" className="btn btn-green">Quero me inscrever <ArrowRight size={18} /></Link>
                  <button type="button" className="btn btn-ghost" onClick={openVideo}>
                    <Play size={18} fill="currentColor" /> Assistir ao vídeo
                  </button>
                </div>
              </div>
              <div className="cd-hero-media">
                <div className="cd-hero-frame">
                  <img src={hqSrc || course.fallbackImage} alt={course.imageAlt} fetchPriority="high" />
                  <span className="cd-tag">{course.tag}</span>
                  <span className="cd-num" aria-hidden="true">{course.num}</span>
                  <button
                    type="button"
                    className="cd-media-play"
                    onClick={openVideo}
                    aria-label={`Assistir ao vídeo explicando o curso de ${course.title}`}
                  >
                    <span className="cd-play"><Play size={32} fill="currentColor" /></span>
                  </button>
                  <span className="cd-video-hint">▶ Vídeo: conheça o curso</span>
                </div>
                {mascotSrc && (
                  <img className="cd-hero-mascot cd-bobbing" src={mascotSrc} alt="" aria-hidden="true" loading="lazy" />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* INTRO SIMPLES */}
        <section style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <span className="eyebrow">Em resumo</span>
            <h2 style={{ margin: "16px 0 18px" }}>O que é esse <span className="green">curso?</span></h2>
            <p className="lead" style={{ fontSize: "1.15rem" }}>{course.intro}</p>
          </div>
        </section>

        {/* NÍVEIS GAMIFICADOS */}
        <section>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Sua jornada</span>
                <h2 style={{ marginTop: 14 }}>Suba de <span className="green">nível</span>, missão a missão</h2>
                <p className="lead">Nada de conteúdo jogado de uma vez: você avança fase a fase, ganha XP a cada conquista e sempre sabe qual é o próximo passo.</p>
              </div>
            </div>
            <div className="cd-levels">
              {course.levels.map((level, i) => (
                <article className="cd-level" key={level.title}>
                  <div className="cd-level-badge">
                    <span><small>Nível</small><strong>{i + 1}</strong></span>
                  </div>
                  <div>
                    <h3>{level.title}</h3>
                    <p className="mission"><strong style={{ color: "var(--soft)" }}>Missão:</strong> {level.mission}</p>
                    <div className="cd-xp" aria-hidden="true">
                      <div className="cd-xp-top"><span>Progresso da jornada</span><span>{level.xp}</span></div>
                      <div className="cd-xp-bar"><i style={{ width: `${((i + 1) / course.levels.length) * 100}%` }} /></div>
                    </div>
                  </div>
                  <ul className="cd-level-points">
                    {level.points.map((point) => (
                      <li key={point}><Check size={18} /><span>{point}</span></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Mão na massa</span>
                <h2 style={{ marginTop: 14 }}>Projetos que você <span className="green">vai criar</span></h2>
                <p className="lead">Aprender fazendo: cada etapa termina com algo concreto para mostrar, guardar no portfólio e continuar evoluindo.</p>
              </div>
            </div>
            <div className="cd-cards">
              {course.projects.map((project, i) => {
                const Icon = PROJECT_ICONS[i % PROJECT_ICONS.length];
                return (
                  <article className="cd-card" key={project.title}>
                    <span className="ic"><Icon size={26} /></span>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PARA QUEM É + COMO FUNCIONA */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap cd-split">
            <article className="cd-panel">
              <h3><Users size={26} /> Para quem é?</h3>
              <ul className="cd-checks">
                {course.audience.map((item) => (
                  <li key={item}><Check size={18} /><span>{item}</span></li>
                ))}
              </ul>
            </article>
            <article className="cd-panel">
              <h3><Zap size={26} /> Como funciona?</h3>
              <div className="cd-steps">
                {course.how.map((step, i) => (
                  <div className="cd-step" key={step.title}>
                    <span className="cd-step-num">{String(i + 1).padStart(2, "0")}</span>
                    <div><strong>{step.title}</strong><span>{step.desc}</span></div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* FERRAMENTAS */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Seu inventário</span>
                <h2 style={{ marginTop: 14 }}>{course.toolsHeading}</h2>
                <p className="lead">As ferramentas que você vai desbloquear e aprender a usar durante o curso, sem complicação.</p>
              </div>
            </div>
            <div className="cd-tools">
              {course.tools.map((tool) => (
                <article className="cd-tool" key={tool.name}>
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROFESSOR */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Seu mentor</span>
                <h2 style={{ marginTop: 14 }}>Aprenda com quem <span className="green">vive isso</span></h2>
              </div>
            </div>
            <div className="cd-prof">
              <figure className="cd-prof-photo">
                {professorSrc && <img src={professorSrc} alt="Professor Yuri Cardoso" loading="lazy" />}
                <figcaption>
                  <strong>Professor Yuri Cardoso</strong>
                  <span>Desenvolvimento de Jogos · Design Gráfico · Informática Básica · História</span>
                </figcaption>
              </figure>
              <div className="cd-prof-body">
                <h3>Formação de verdade, linguagem simples e acompanhamento de perto.</h3>
                <p>
                  Yuri é professor de Desenvolvimento de Jogos, Design Gráfico, Informática Básica e História,
                  com pós-graduações em Desenvolvimento Full Stack, Engenharia de Software e Neuropsicopedagogia,
                  além de formação em Ciência da Computação e História (licenciatura).
                </p>
                <div className="cd-prof-roles">
                  <span><Gamepad2 size={16} /> Professor de Desenvolvimento de Jogos</span>
                  <span><Palette size={16} /> Professor de Design Gráfico</span>
                  <span><Laptop size={16} /> Professor de Informática Básica</span>
                  <span><BookOpen size={16} /> Professor de História</span>
                  <span><Brain size={16} /> Neuropsicopedagogo</span>
                  <span><GraduationCap size={16} /> Pós em Full Stack e Engenharia de Software</span>
                </div>
                <div className="cd-prof-stats">
                  <div><strong>4 anos</strong><span>ensinando Desenvolvimento de Jogos</span></div>
                  <div><strong>10+ anos</strong><span>de experiência em Design Gráfico</span></div>
                  <div><strong>200+</strong><span>alunos formados em Jogos</span></div>
                  <div><strong>50+</strong><span>alunos formados em Design</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Antes de começar</span>
                <h2 style={{ marginTop: 14 }}>Perguntas <span className="green">frequentes</span></h2>
              </div>
            </div>
            <div className="cd-faq">
              {course.faq.map(([question, answer], i) => (
                <div className={`cd-faq-item ${activeFaq === i ? "open" : ""}`} key={question}>
                  <button
                    type="button"
                    aria-expanded={activeFaq === i}
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  >
                    <span>{question}</span>
                    <span className="cd-faq-plus"><ChevronDown size={18} /></span>
                  </button>
                  <div className="cd-faq-answer"><div><p>{answer}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUTROS CURSOS */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Continue explorando</span>
                <h2 style={{ marginTop: 14 }}>Outros <span className="green">cursos</span></h2>
              </div>
              <Link to="/#cursos" className="btn btn-ghost">Ver todos os cursos <ArrowRight size={17} /></Link>
            </div>
            <div className="cd-others">
              {others.map((other) => (
                <Link className="cd-other" to={other.route} key={other.videoKey}>
                  <span className="top">
                    <span className="ic"><other.Icon size={24} /></span>
                    <span className="num" aria-hidden="true">{other.num}</span>
                  </span>
                  <h3>{other.title}</h3>
                  <p>{other.desc}</p>
                  <span className="go">Conhecer o curso <ArrowRight size={17} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cd-final-box">
              <div>
                <span className="eyebrow" style={{ color: "#07320b" }}>Sua próxima fase começa aqui</span>
                <h2 style={{ margin: "16px 0" }}>Pronto para entrar no jogo?</h2>
                <p>
                  Fale com a Slime Code, tire suas dúvidas sobre o curso de {course.title} e descubra
                  como começar. Sem compromisso: a gente explica tudo com calma.
                </p>
                <div className="cd-final-ctas">
                  <Link to="/#contato" className="btn cd-btn-dark">Quero me inscrever <ArrowRight size={18} /></Link>
                  <Link to="/" className="btn cd-btn-outline">Voltar para a página inicial</Link>
                </div>
              </div>
              <div className="cd-final-mascot">
                {mascotSrc && <img className="cd-bobbing" src={mascotSrc} alt="Mascote Slime Code de pele verde" loading="lazy" />}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="cd-footer">
        <div className="wrap">
          <div className="cd-foot-grid">
            <div>
              <Link to="/" className="cd-brand" aria-label="Slime Code — página inicial">
                <img className="cd-logo" src={page04Logo} alt="Logomarca Slime Code" />
                <span>Slime<b>Code</b></span>
              </Link>
              <p>Escola de tecnologia e criação — e Game House. Aprenda a programar, desenhar, usar o computador e falar inglês em um espaço feito para jogar e criar.</p>
              <div className="cd-socials">
                <a href="https://instagram.com/slimecode" aria-label="Instagram Slime Code"><Instagram size={18} /></a>
                <a href="mailto:contato@slimecode.com.br" aria-label="Enviar email"><Mail size={18} /></a>
              </div>
            </div>
            <div>
              <h4>Cursos</h4>
              <ul>
                {ALL_COURSES.map((c) => (
                  <li key={c.videoKey}><Link to={c.route}>{c.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Navegação</h4>
              <ul>
                <li><Link to="/">Página inicial</Link></li>
                <li><Link to="/#cursos">Cursos</Link></li>
                <li><Link to="/#espaco">Game House</Link></li>
                <li><Link to="/loja">Loja</Link></li>
              </ul>
            </div>
            <div>
              <h4>Aluno</h4>
              <ul>
                <li><Link to="/login">Área do aluno</Link></li>
                <li><Link to="/#contato">Contatos</Link></li>
              </ul>
            </div>
          </div>
          <div className="cd-foot-bottom">
            <span>© {new Date().getFullYear()} Slime Code — Desenvolvimento de Jogos e Design</span>
            <span>Aprenda · Crie · Jogue</span>
          </div>
        </div>
      </footer>

      {videoOpen && (
        <div
          className="cd-modal-backdrop"
          onMouseDown={(event) => { if (event.target === event.currentTarget) closeVideo(); }}
        >
          <div className="cd-modal" role="dialog" aria-modal="true" aria-label={`Vídeo: ${course.title}`}>
            {embed ? (
              <div className="cd-video-frame">
                <button ref={closeRef} className="cd-modal-close" onClick={closeVideo} aria-label="Fechar"><X size={20} /></button>
                <iframe
                  src={embed}
                  title={`Vídeo: ${course.title}`}
                  allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="cd-video-soon">
                <button ref={closeRef} className="cd-modal-close" onClick={closeVideo} aria-label="Fechar"><X size={20} /></button>
                <span className="cd-play"><Play size={30} fill="currentColor" /></span>
                <strong>Vídeo em breve</strong>
                <p>
                  Estamos preparando um vídeo explicando o curso de {course.title}, com motion design
                  e edição personalizada. Volte em breve para assistir!
                </p>
              </div>
            )}
            <div className="cd-modal-body">
              <span className="eyebrow">Curso Slime Code</span>
              <h3>{course.title}</h3>
              <p>{course.tagline}</p>
              <div className="cd-modal-actions">
                <Link to="/#contato" className="btn btn-green">Quero me inscrever <ArrowRight size={17} /></Link>
                <button type="button" className="btn btn-ghost" onClick={closeVideo}>Continuar explorando</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
