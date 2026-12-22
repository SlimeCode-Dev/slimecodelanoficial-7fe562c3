import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X, Play, Gamepad2, Palette, Code2, Monitor, Users, Sparkles, Clock3, Instagram, MessageCircle, CheckCircle2 } from "lucide-react";
import { useLMS } from "@/contexts/LMSContext";
import { useSiteContent } from "@/contexts/SiteContentContext";
import { EditableVideo, EditableImage } from "@/components/landing/Editable";
import mascotGames from "@/assets/mascot-games.jpg";
import mascotDesign from "@/assets/mascot-design.jpg";
import heroGraphic from "@/assets/hero-graphic.jpg";

const rise = { hidden:{opacity:0,y:26}, visible:{opacity:1,y:0,transition:{duration:.6,ease:"easeOut"}} };
function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}) {
 return <motion.div className={className} initial="hidden" whileInView="visible" viewport={{once:true,amount:.14}} variants={rise} transition={{delay}}>{children}</motion.div>;
}
export default function Landing01(){
 const [menu,setMenu]=useState(false);
 const {currentUser}=useLMS();
 const {content,updateContent}=useSiteContent();
 const canEdit=currentUser?.role==="admin";
 return <main className="sc01 min-h-screen overflow-hidden bg-[#f4f7f3] text-[#111a13]">
 <style>{`
 .sc01{--g:#35d36d;--deep:#082b18;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
 .sc01 .display{font-family:'Oswald','Arial Narrow',Impact,sans-serif;font-weight:800;letter-spacing:-.045em;line-height:.9}
 .sc01 .eyebrow{font-size:10px;font-weight:800;letter-spacing:.19em}
 .sc01 .body{font-family:Inter,Arial,sans-serif}
 .sc01 .dark{background:#0a1a10;color:white}
 .sc01 .card{border:1px solid #dce8dd;border-radius:24px;background:white}
 .sc01 .greenbtn{background:var(--g);color:#082b18;border-radius:999px;font-size:11px;font-weight:900;letter-spacing:.08em;padding:15px 23px;display:inline-flex;align-items:center;gap:12px;transition:.2s}
 .sc01 .greenbtn:hover{background:#082b18;color:white;transform:translateY(-2px)}
 .sc01 .photo{position:relative;overflow:hidden;background:linear-gradient(135deg,#0b2c19,#1d7140)}
 .sc01 .photo:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.45),transparent 65%);pointer-events:none}
 .sc01 .ticker{animation:sc01ticker 28s linear infinite}
 @keyframes sc01ticker{to{transform:translateX(-50%)}}
 @media(prefers-reduced-motion:reduce){.sc01 *{animation:none!important;transition:none!important}}
 `}</style>
 <header className="sticky top-0 z-50 border-b border-[#dce8dd] bg-white/95 backdrop-blur-xl">
  <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 md:px-9">
   <a href="#inicio" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#35d36d] text-xl font-black text-[#082b18]">S</span><span className="font-black tracking-[.1em]">SLIME <b className="text-[#27b95c]">CODE</b><small className="body mt-1 block text-[8px] tracking-[.22em] text-[#758078]">EDUCAÇÃO CRIATIVA</small></span></a>
   <nav className="hidden items-center gap-8 text-[10px] font-black tracking-widest md:flex"><a href="#cursos">CURSOS</a><a href="#sobre">SOBRE</a><a href="#gamehouse">GAME HOUSE</a><a href="#contato">CONTATO</a></nav>
   <div className="hidden items-center gap-4 md:flex"><Link to="/login" className="text-[10px] font-black tracking-widest">ÁREA DO ALUNO</Link><a href="#cursos" className="greenbtn">COMECE A CRIAR <ArrowUpRight size={15}/></a></div>
   <button className="md:hidden" onClick={()=>setMenu(v=>!v)} aria-label="Abrir menu">{menu?<X/>:<Menu/>}</button>
  </div>
  {menu&&<nav className="body flex flex-col gap-4 border-t bg-white p-5 text-sm font-bold md:hidden"><a onClick={()=>setMenu(false)} href="#cursos">Cursos</a><a onClick={()=>setMenu(false)} href="#sobre">Sobre</a><a onClick={()=>setMenu(false)} href="#gamehouse">Game House</a><Link to="/login">Área do aluno</Link></nav>}
 </header>

 <section id="inicio" className="dark relative overflow-hidden">
  <div className="pointer-events-none absolute inset-0 opacity-20" style={{backgroundImage:"linear-gradient(rgba(53,211,109,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(53,211,109,.16) 1px,transparent 1px)",backgroundSize:"46px 46px"}}/>
  <div className="relative mx-auto grid max-w-[1320px] gap-8 px-5 py-16 md:min-h-[690px] md:grid-cols-[1.05fr_.95fr] md:items-center md:px-9 md:py-20">
   <div><Reveal><p className="eyebrow mb-8 text-[#58e98a]">SLIME CODE · EDUCAÇÃO, TECNOLOGIA E CRIATIVIDADE</p><h1 className="display text-[clamp(4rem,8.5vw,7.7rem)]">IDEIAS<br/>GANHAM<br/><span className="text-[#35d36d]">VIDA.</span></h1><p className="body mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">Descubra o universo da criação digital. Aprenda a desenvolver jogos, explorar o design e transformar sua criatividade em projetos reais.</p><div className="mt-9 flex flex-wrap gap-3"><a className="greenbtn" href="#cursos">EXPLORE OS CURSOS <ArrowUpRight size={16}/></a><a href="#apresentacao" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-[10px] font-black tracking-widest"><Play size={14} className="text-[#55e985]"/> ASSISTA À APRESENTAÇÃO</a></div></Reveal></div>
   <Reveal delay={.12} className="relative"><div className="absolute -inset-5 rounded-[34px] bg-[#35d36d]/20 blur-3xl"/><div className="relative overflow-hidden rounded-[30px] border border-[#35d36d]/30 bg-[#102719] p-2"><img src={heroGraphic} alt="Universo criativo Slime Code" className="h-[380px] w-full rounded-[23px] object-cover md:h-[500px]"/><div className="absolute bottom-6 left-6 right-6 flex items-end justify-between"><span className="eyebrow rounded-full bg-[#35d36d] px-4 py-2 text-[#082b18]">IMAGINE · APRENDA · CRIE</span><span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#082b18]"><ArrowUpRight/></span></div></div><div className="body absolute -left-4 top-9 rounded-xl border border-white/10 bg-[#0d2114]/90 px-4 py-3 text-xs shadow-xl"><b className="text-[#55e985]">01 /</b> CRIATIVIDADE EM AÇÃO</div></Reveal>
  </div>
 </section>
 <div className="overflow-hidden bg-[#35d36d] py-4 text-[#082b18]"><div className="ticker flex w-max gap-8 whitespace-nowrap text-xs font-black tracking-[.16em]">{Array.from({length:4}).map((_,i)=><span key={i}>DESENVOLVIMENTO DE JOGOS ✳ DESIGN GRÁFICO ✳ PROGRAMAÇÃO ✳ MODELAGEM 3D ✳ CRIATIVIDADE ✳</span>)}</div></div>

 <section id="sobre" className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 md:grid-cols-[.9fr_1.1fr] md:px-9 md:py-32">
  <Reveal><span className="eyebrow text-[#22ae55]">01 — NOSSA ESSÊNCIA</span><h2 className="display mt-7 text-5xl md:text-7xl">NÃO É SÓ<br/>APRENDER.<br/><span className="text-[#27bd5d]">É CRIAR.</span></h2></Reveal>
  <Reveal delay={.1} className="flex flex-col justify-end"><p className="body text-xl leading-9 text-[#5e6a61]">Na Slime Code, o aluno deixa de ser apenas espectador e passa a construir. Com orientação, prática e projetos, cada descoberta se transforma em uma nova habilidade.</p><div className="mt-9 grid grid-cols-3 gap-3">{[{n:"01",t:"EXPLORAR"},{n:"02",t:"PRATICAR"},{n:"03",t:"REALIZAR"}].map(x=><div key={x.n} className="rounded-2xl bg-[#e7f1e9] p-4"><b className="text-sm text-[#27bd5d]">{x.n}</b><p className="mt-2 text-[9px] font-black tracking-widest">{x.t}</p></div>)}</div></Reveal>
 </section>

 <section id="apresentacao" className="bg-[#e8f1e9] py-20 md:py-28"><div className="mx-auto max-w-[1320px] px-5 md:px-9"><Reveal className="mb-10 text-center"><span className="eyebrow text-[#209e4c]">CONHEÇA A NOSSA PROPOSTA</span><h2 className="display mt-5 text-4xl md:text-6xl">VAMOS MOSTRAR O QUE É POSSÍVEL?</h2><p className="body mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#647168]">Assista à apresentação e conheça os cursos, nossa metodologia e as possibilidades que esperam por você.</p></Reveal><Reveal><div className="relative mx-auto max-w-[1000px] rounded-[28px] border-[7px] border-white bg-[#061a0d] shadow-2xl"><EditableVideo canEdit={canEdit} url={content.heroVideoUrl} onChange={v=>updateContent({heroVideoUrl:v})} className="relative"/></div></Reveal><p className="body mt-5 text-center text-xs text-[#758078]">Vídeo de apresentação · Slime Code</p></div></section>

 <section id="cursos" className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32"><Reveal className="mb-12"><span className="eyebrow text-[#209e4c]">02 — ENCONTRE SUA JORNADA</span><h2 className="display mt-6 text-5xl md:text-7xl">O QUE VOCÊ<br/><span className="text-[#27bd5d]">QUER CRIAR?</span></h2><p className="body mt-5 max-w-xl text-sm leading-7 text-[#657168]">Escolha uma área, descubra novas ferramentas e comece a transformar curiosidade em conhecimento.</p></Reveal>
  <div className="grid gap-6 md:grid-cols-2">
   <Reveal><article className="card overflow-hidden shadow-sm"><div className="relative h-[280px] bg-[#092b18]"><EditableImage canEdit={canEdit} src={mascotGames} alt="Mascote Slime Code gamer" onChange={()=>{}} className="h-full w-full object-cover"/></div><div className="p-7 md:p-9"><span className="eyebrow text-[#22ae55]">01 · DO CONCEITO AO PLAY</span><h3 className="display mt-4 text-4xl">DESENVOLVIMENTO<br/>DE JOGOS</h3><p className="body mt-4 text-sm leading-7 text-[#647168]">Crie personagens, construa mundos, aprenda lógica e programação e desenvolva seus próprios jogos.</p><ul className="body mt-5 space-y-2 text-sm">{["Game design e lógica de programação","Criação de jogos 2D e 3D","Modelagem, cenários e experiências interativas"].map(t=><li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#27bd5d]"/>{t}</li>)}</ul><Link to="/cursos/desenvolvimento-de-jogos" className="greenbtn mt-7">CONHEÇA O CURSO <ArrowRight size={16}/></Link></div></article></Reveal>
   <Reveal delay={.1}><article className="card overflow-hidden shadow-sm"><div className="relative h-[280px] bg-[#092b18]"><EditableImage canEdit={canEdit} src={mascotDesign} alt="Mascote Slime Code designer" onChange={()=>{}} className="h-full w-full object-cover"/></div><div className="p-7 md:p-9"><span className="eyebrow text-[#22ae55]">02 · IDEIAS QUE GANHAM FORMA</span><h3 className="display mt-4 text-4xl">DESIGN<br/>GRÁFICO</h3><p className="body mt-4 text-sm leading-7 text-[#647168]">Explore o universo visual, crie identidades, artes, interfaces e conteúdos com personalidade.</p><ul className="body mt-5 space-y-2 text-sm">{["Identidade visual e composição","UX/UI, interfaces e prototipagem","Pixel art, edição e criação digital"].map(t=><li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#27bd5d]"/>{t}</li>)}</ul><Link to="/cursos/design-grafico" className="greenbtn mt-7">CONHEÇA O CURSO <ArrowRight size={16}/></Link></div></article></Reveal>
  </div>
 </section>

 <section className="dark py-20 md:py-28"><div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:grid-cols-[.85fr_1.15fr] md:items-center md:px-9"><Reveal><span className="eyebrow text-[#55e985]">03 — APRENDER FAZENDO</span><h2 className="display mt-6 text-5xl md:text-7xl">FERRAMENTAS<br/>PARA IR<br/><span className="text-[#35d36d]">MAIS LONGE.</span></h2><p className="body mt-6 max-w-md text-sm leading-7 text-white/60">Conheça ferramentas do universo criativo e tecnológico, aplicadas em projetos e desafios práticos.</p></Reveal><Reveal delay={.1} className="grid grid-cols-2 gap-3">{[{icon:<Gamepad2/>,t:"GAME DESIGN"},{icon:<Code2/>,t:"PROGRAMAÇÃO"},{icon:<Palette/>,t:"DESIGN DIGITAL"},{icon:<Monitor/>,t:"TECNOLOGIA"}].map(x=><div key={x.t} className="rounded-2xl border border-white/15 bg-white/[.05] p-6"><span className="text-[#55e985]">{x.icon}</span><p className="mt-5 text-xs font-black tracking-widest">{x.t}</p></div>)}</Reveal></div></section>

 <section id="gamehouse" className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32"><Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><span className="eyebrow text-[#209e4c]">04 — DIVERSÃO E COMUNIDADE</span><h2 className="display mt-6 text-5xl md:text-7xl">GAME<br/><span className="text-[#27bd5d]">HOUSE.</span></h2></div><p className="body max-w-md text-sm leading-7 text-[#647168]">Além dos cursos, a Slime Code também tem um espaço para jogar, se divertir e compartilhar experiências. Conheça a Game House.</p></Reveal>
  <div className="grid gap-4 md:grid-cols-[1.25fr_.75fr]"><Reveal><div className="photo min-h-[390px] rounded-[26px] p-7"><div className="absolute inset-0 flex items-center justify-center text-white/15"><Gamepad2 size={190}/></div><div className="absolute bottom-7 left-7 z-10"><span className="eyebrow text-[#68ee98]">UM ESPAÇO PARA JOGAR</span><h3 className="mt-3 text-3xl font-black text-white">ENCONTRE SUA<br/>PRÓXIMA FASE.</h3></div><span className="eyebrow absolute right-6 top-6 z-10 rounded-full border border-white/30 px-4 py-2 text-white">FOTO DA GAME HOUSE</span></div></Reveal><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1"><Reveal delay={.08}><div className="photo min-h-[185px] rounded-[26px] p-6"><span className="eyebrow absolute bottom-6 left-6 z-10 text-white">AMBIENTE E EQUIPAMENTOS</span></div></Reveal><Reveal delay={.16}><div className="photo min-h-[185px] rounded-[26px] p-6"><span className="eyebrow absolute bottom-6 left-6 z-10 text-white">MOMENTOS DA COMUNIDADE</span></div></Reveal></div></div>
  <div className="body mt-7 grid gap-3 sm:grid-cols-3"><div className="rounded-2xl bg-[#e9f2eb] p-5 flex items-center gap-3"><Gamepad2 className="text-[#27bd5d]"/> <b className="text-xs">Jogos e experiências</b></div><div className="rounded-2xl bg-[#e9f2eb] p-5 flex items-center gap-3"><Users className="text-[#27bd5d]"/> <b className="text-xs">Diversão com amigos</b></div><div className="rounded-2xl bg-[#e9f2eb] p-5 flex items-center gap-3"><Clock3 className="text-[#27bd5d]"/> <b className="text-xs">Acesso por hora</b></div></div>
 </section>

 <section id="contato" className="bg-[#35d36d] text-[#082b18]"><div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-9 md:py-20"><div><p className="eyebrow">SUA PRÓXIMA CONQUISTA COMEÇA AGORA</p><h2 className="display mt-4 text-5xl md:text-7xl">VAMOS CRIAR<br/>ALGO INCRÍVEL?</h2></div><div className="max-w-sm"><p className="body mb-6 text-sm leading-7 text-[#082b18]/75">Fale com a equipe e descubra qual curso pode ser o primeiro passo da sua jornada criativa.</p><a href="https://wa.me/5571981971680" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#082b18] px-7 py-4 text-xs font-black tracking-widest text-white">FALAR COM A EQUIPE <MessageCircle size={17}/></a></div></div></section>
 <footer className="dark px-5 py-12 md:px-9"><div className="mx-auto grid max-w-[1320px] gap-8 md:grid-cols-[1fr_auto_auto] md:items-center"><div><b className="text-xl tracking-widest">SLIME <span className="text-[#35d36d]">CODE</span></b><p className="body mt-3 max-w-sm text-xs leading-6 text-white/45">Educação criativa, tecnologia e experiências para transformar ideias em projetos.</p></div><div className="body flex flex-col gap-3 text-xs text-white/60"><a href="#cursos">Cursos</a><a href="#gamehouse">Game House</a><Link to="/login">Área do aluno</Link></div><a href="https://www.instagram.com/slimecodebr/" target="_blank" rel="noreferrer" className="body flex items-center gap-2 text-xs text-[#55e985]"><Instagram size={17}/> Instagram</a></div><div className="body mx-auto mt-10 max-w-[1320px] border-t border-white/10 pt-5 text-[10px] text-white/35">© {new Date().getFullYear()} Slime Code · Página experimental 01</div></footer>
 </main>;
}
