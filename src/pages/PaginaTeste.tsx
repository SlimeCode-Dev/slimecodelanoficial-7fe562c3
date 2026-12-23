import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, ArrowRight, Code2, Gamepad2, Cpu, Palette, Boxes, Menu, X, Sparkles, Terminal, GraduationCap, Instagram, Mail, Play, MousePointer2, Layers3, Braces, MonitorPlay, MoveUpRight } from "lucide-react";

const courses = [
 { id:"01", title:"Desenvolvimento de jogos", eyebrow:"DO CONCEITO AO PLAY", desc:"Crie personagens, construa cenários e programe experiências interativas do seu jeito.", icon:Gamepad2, tags:["GAME DESIGN","PROGRAMAÇÃO","3D"] },
 { id:"02", title:"Design digital", eyebrow:"IDEIAS QUE GANHAM FORMA", desc:"Explore composição, identidade visual, pixel art e experiências que conectam pessoas.", icon:Palette, tags:["UX/UI","PIXEL ART","CRIATIVIDADE"] },
 { id:"03", title:"Informática & tecnologia", eyebrow:"DOMINE O DIGITAL", desc:"Desenvolva autonomia com ferramentas, produtividade e fundamentos da tecnologia.", icon:Cpu, tags:["EXCEL","WORD","FUNDAMENTOS"] }
];
const rise: Variants = { hidden:{opacity:0,y:34}, show:{opacity:1,y:0,transition:{duration:.7,ease:[.2,.8,.2,1]}} };
function InView({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}) {
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:"hidden"} whileInView="show" viewport={{once:true,amount:.15}} variants={rise} transition={{delay}}>{children}</motion.div>;
}
export default function PaginaTeste(){
 const [menu,setMenu]=useState(false); const reduce=useReducedMotion();
 return <main className="sc-test min-h-screen overflow-hidden bg-[#070A08] text-[#F4F7F4]">
 <style>{`
 .sc-test{font-family:Inter,ui-sans-serif,system-ui,sans-serif;--lime:#9BFF4A;--green:#43F59A}
 .sc-test .mono{font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.19em}
 .sc-test .display{font-size:clamp(4.1rem,10.2vw,10rem);line-height:.78;letter-spacing:-.095em;font-weight:950}
 .sc-test .stroke{-webkit-text-stroke:1px rgba(255,255,255,.72);color:transparent}
 .sc-test .hero-art{background:radial-gradient(ellipse at 53% 48%,rgba(112,255,84,.28),transparent 32%),radial-gradient(ellipse at 80% 20%,rgba(35,117,71,.4),transparent 35%),linear-gradient(145deg,#17291b,#080d0a 65%)}
 .sc-test .hero-art:before{content:"";position:absolute;inset:0;background:linear-gradient(120deg,transparent 35%,rgba(255,255,255,.05) 50%,transparent 65%);background-size:220% 100%;animation:shine 8s linear infinite}
 .sc-test .scan{background:repeating-linear-gradient(0deg,transparent 0 4px,rgba(255,255,255,.035) 5px)}
 .sc-test .orb{background:radial-gradient(circle at 35% 28%,#c4ff9e 0,#65d65b 13%,#1b6038 42%,#0a2113 70%);box-shadow:inset -30px -28px 55px #020704,0 0 100px rgba(92,255,117,.25)}
 .sc-test .cardline{border-top:1px solid rgba(255,255,255,.18);transition:background .3s,border-color .3s,transform .3s}
 .sc-test .cardline:hover{background:#101b12;border-color:#9BFF4A;transform:translateY(-5px)}
 .sc-test .ticker{animation:marquee 28s linear infinite}
 .sc-test .grid{background-image:linear-gradient(rgba(155,255,74,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(155,255,74,.08) 1px,transparent 1px);background-size:42px 42px}
 @keyframes marquee{to{transform:translateX(-50%)}}
 @keyframes shine{to{background-position:-220% 0}}
 @keyframes bob{50%{transform:translateY(-12px) rotate(3deg)}}
 .sc-test .bob{animation:bob 5s ease-in-out infinite}
 @media(prefers-reduced-motion:reduce){.sc-test *, .sc-test *:before,.sc-test *:after{animation:none!important;transition:none!important}}
 `}</style>
 <header className="relative z-50 border-b border-white/10 bg-[#070A08]">
  <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 md:px-12">
   <a href="#inicio" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center bg-[#9BFF4A] text-black"><Code2 size={23}/></span><span className="text-sm font-black tracking-[.16em]">SLIME<span className="text-[#9BFF4A]">CODE</span><small className="mt-1 block text-[8px] tracking-[.25em] text-white/40">EDUCAÇÃO CRIATIVA</small></span></a>
   <nav className="hidden items-center gap-9 text-[10px] font-bold tracking-[.16em] text-white/55 lg:flex"><a href="#sobre" className="hover:text-[#9BFF4A]">A SLIME CODE</a><a href="#experiencias" className="hover:text-[#9BFF4A]">O QUE VOCÊ CRIA</a><a href="#trilhas" className="hover:text-[#9BFF4A]">FORMAÇÃO</a></nav>
   <div className="hidden items-center gap-6 md:flex"><Link to="/login" className="text-[10px] font-bold tracking-[.15em] text-white/65 hover:text-white">ÁREA DO ALUNO</Link><a href="#trilhas" className="bg-[#9BFF4A] px-5 py-3 text-[10px] font-black tracking-wider text-black hover:bg-white">ENCONTRE SUA TRILHA ↗</a></div>
   <button className="lg:hidden" onClick={()=>setMenu(!menu)} aria-label="Abrir menu">{menu?<X/>:<Menu/>}</button>
  </div>
  {menu&&<nav className="flex flex-col gap-5 border-t border-white/10 bg-[#070A08] p-6 text-xs font-bold tracking-widest lg:hidden"><a onClick={()=>setMenu(false)} href="#sobre">A SLIME CODE</a><a onClick={()=>setMenu(false)} href="#experiencias">O QUE VOCÊ CRIA</a><a onClick={()=>setMenu(false)} href="#trilhas">FORMAÇÃO</a><Link to="/login">ÁREA DO ALUNO</Link></nav>}
 </header>

 <section id="inicio" className="relative border-b border-white/10">
  <div className="pointer-events-none absolute inset-0 grid opacity-60"/><div className="mx-auto grid max-w-[1500px] md:min-h-[760px] md:grid-cols-[1.05fr_.95fr]">
   <div className="relative z-10 flex flex-col justify-center px-5 pb-16 pt-20 md:px-12 md:py-24">
    <InView><p className="mono mb-9 flex items-center gap-3 text-[#9BFF4A]"><span className="h-px w-9 bg-[#9BFF4A]"/> UM NOVO JEITO DE APRENDER E CRIAR</p></InView>
    <InView delay={.08}><h1 className="display">NÃO<br/><span className="stroke">ESPERE</span><br/>O <span className="text-[#9BFF4A]">FUTURO.</span><br/><span className="text-[.72em]">CRIE.</span></h1></InView>
    <InView delay={.16}><p className="mt-10 max-w-lg text-base leading-8 text-white/55 md:text-lg">Tecnologia não é só algo para usar. É algo que você pode inventar. Descubra o que acontece quando criatividade e conhecimento trabalham juntos.</p></InView>
    <InView delay={.23}><div className="mt-9 flex flex-wrap items-center gap-5"><a href="#trilhas" className="group inline-flex items-center gap-4 bg-[#9BFF4A] px-7 py-4 text-xs font-black tracking-wider text-black">DESCUBRA SEU CAMINHO <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a><a href="#sobre" className="flex items-center gap-2 text-xs font-bold text-white/60 hover:text-white"><Play size={14} className="text-[#9BFF4A]"/> CONHEÇA A SLIME CODE</a></div></InView>
    <div className="mt-16 flex items-center gap-4 text-[9px] font-bold tracking-[.18em] text-white/35"><span>01 / 04</span><span className="h-px w-16 bg-white/20"/><span>IMAGINAR · APRENDER · CONSTRUIR</span></div>
   </div>
   <div className="relative min-h-[490px] overflow-hidden border-l border-white/10 md:min-h-full">
    <div className="hero-art absolute inset-0"/><div className="grid absolute inset-0 opacity-60"/><div className="scan absolute inset-0 opacity-40"/>
    <div className="absolute left-7 top-7 z-10 mono text-white/50">SLM / CREATIVE SYSTEM 001</div><div className="absolute right-7 top-7 z-10 mono text-[#9BFF4A]">● SYSTEM ONLINE</div>
    <motion.div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#9BFF4A]/25 md:h-[410px] md:w-[410px]" animate={reduce?{}:{rotate:360}} transition={{duration:60,repeat:Infinity,ease:"linear"}}><div className="absolute left-[12%] top-[12%] h-3 w-3 rounded-full bg-[#9BFF4A] shadow-[0_0_25px_8px_rgba(155,255,74,.4)]"/><div className="absolute bottom-[8%] right-[18%] h-2 w-2 rounded-full bg-white"/></motion.div>
    <div className="orb bob absolute left-1/2 top-1/2 grid h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[42%] md:h-[270px] md:w-[270px]"><div className="text-center text-[#07110A]"><Code2 size={58} className="mx-auto mb-3"/><p className="text-xl font-black tracking-[.16em]">SC<span className="text-white">_</span></p><p className="mono mt-1 text-[8px] text-[#07110A]/65">CREATE YOUR WORLD</p></div></div>
    <div className="absolute bottom-8 left-7 right-7 z-10 flex items-end justify-between"><div><p className="mono text-[#9BFF4A]">IDEIA → EXPERIÊNCIA</p><p className="mt-2 text-xs text-white/50">Tudo começa com uma possibilidade.</p></div><span className="grid h-12 w-12 place-items-center border border-white/20"><ArrowDown size={18}/></span></div>
    <div className="absolute left-[8%] top-[31%] z-10 border border-white/15 bg-black/50 p-3 backdrop-blur-md"><Terminal size={19} className="text-[#9BFF4A]"/><p className="mono mt-2 text-[8px]">CODE</p></div>
    <div className="absolute bottom-[24%] right-[7%] z-10 border border-white/15 bg-black/50 p-3 backdrop-blur-md"><Gamepad2 size={19} className="text-[#9BFF4A]"/><p className="mono mt-2 text-[8px]">PLAY</p></div>
   </div>
  </div>
  <div className="overflow-hidden border-y border-white/10 bg-[#9BFF4A] py-4 text-black"><div className="ticker flex w-max gap-8 whitespace-nowrap mono text-[11px]">{Array.from({length:4}).map((_,i)=><span key={i} className="flex gap-8">GAME DEVELOPMENT ✳ DESIGN DIGITAL ✳ PROGRAMAÇÃO ✳ CRIATIVIDADE ✳ TECNOLOGIA ✳</span>)}</div></div>
 </section>

 <section id="sobre" className="mx-auto grid max-w-[1500px] gap-14 px-5 py-24 md:grid-cols-[.85fr_1.15fr] md:px-12 md:py-36">
  <InView><p className="mono mb-7 text-[#9BFF4A]">01 — QUEM SOMOS</p><h2 className="text-5xl font-black leading-[.9] tracking-[-.075em] md:text-7xl">AQUI, VOCÊ<br/>NÃO FICA<br/><span className="text-[#9BFF4A]">SÓ NA IDEIA.</span></h2></InView>
  <InView delay={.1} className="flex flex-col justify-end"><p className="max-w-2xl text-xl leading-9 text-white/65 md:text-2xl">A Slime Code é um espaço para explorar o universo da criação digital. Um lugar onde aprender significa colocar a mão na massa, testar possibilidades e ver suas ideias se tornarem projetos reais.</p><div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">{[{a:"01",b:"CURIOSIDADE"},{a:"02",b:"PRÁTICA"},{a:"03",b:"EVOLUÇÃO"}].map(v=><div key={v.a}><span className="mono text-[#9BFF4A]">{v.a}</span><p className="mt-3 text-[9px] font-black tracking-[.13em] text-white/65 md:text-xs">{v.b}</p></div>)}</div></InView>
 </section>

 <section id="experiencias" className="relative border-y border-white/10 bg-[#0D130F] py-24 md:py-32"><div className="mx-auto max-w-[1500px] px-5 md:px-12">
  <InView className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="mono mb-6 text-[#9BFF4A]">02 — DO APRENDIZADO À CRIAÇÃO</p><h2 className="text-5xl font-black leading-[.9] tracking-[-.07em] md:text-7xl">MENOS<br/><span className="text-[#9BFF4A]">SCROLL.</span> MAIS<br/>CRIAÇÃO.</h2></div><p className="max-w-sm text-sm leading-7 text-white/50">O conhecimento ganha outro significado quando você consegue construir algo com ele.</p></InView>
  <div className="grid gap-3 md:grid-cols-3">
   <InView><div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-white/10 bg-[#111B13] p-7"><div className="absolute -right-8 top-10 text-[170px] font-black leading-none text-[#9BFF4A]/[.06]">01</div><Gamepad2 size={34} className="relative text-[#9BFF4A]"/><div className="relative"><p className="mono mb-3 text-[#9BFF4A]">INTERATIVIDADE</p><h3 className="text-3xl font-black">JOGOS<br/>COM SUA<br/>ASSINATURA.</h3><p className="mt-4 max-w-xs text-sm leading-6 text-white/50">Mecânicas, personagens, mundos e desafios criados por você.</p></div></div></InView>
   <InView delay={.1}><div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-white/10 bg-[#172019] p-7"><div className="absolute -right-8 top-10 text-[170px] font-black leading-none text-[#9BFF4A]/[.06]">02</div><Layers3 size={34} className="relative text-[#9BFF4A]"/><div className="relative"><p className="mono mb-3 text-[#9BFF4A]">EXPRESSÃO VISUAL</p><h3 className="text-3xl font-black">DESIGN QUE<br/>COMUNICA.</h3><p className="mt-4 max-w-xs text-sm leading-6 text-white/50">Identidade, interfaces e imagens que dão forma às ideias.</p></div></div></InView>
   <InView delay={.2}><div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-white/10 bg-[#111B13] p-7"><div className="absolute -right-8 top-10 text-[170px] font-black leading-none text-[#9BFF4A]/[.06]">03</div><Braces size={34} className="relative text-[#9BFF4A]"/><div className="relative"><p className="mono mb-3 text-[#9BFF4A]">PENSAMENTO DIGITAL</p><h3 className="text-3xl font-black">TECNOLOGIA<br/>NA PRÁTICA.</h3><p className="mt-4 max-w-xs text-sm leading-6 text-white/50">Ferramentas e habilidades para resolver problemas e construir.</p></div></div></InView>
  </div>
 </div></section>

 <section id="trilhas" className="mx-auto max-w-[1500px] px-5 py-24 md:px-12 md:py-36">
  <InView className="mb-14"><p className="mono mb-6 text-[#9BFF4A]">03 — SUA JORNADA COMEÇA AQUI</p><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 className="text-5xl font-black leading-[.9] tracking-[-.07em] md:text-7xl">ESCOLHA O QUE<br/><span className="text-[#9BFF4A]">QUER CONSTRUIR.</span></h2><p className="max-w-xs text-sm leading-7 text-white/50">Cada trilha abre uma nova possibilidade. Qual delas combina com a sua próxima ideia?</p></div></InView>
  <div className="border-t border-white/20">{courses.map((c,i)=><InView key={c.id} delay={i*.06}><article className="cardline grid gap-6 py-8 md:grid-cols-[70px_1fr_1fr_50px] md:items-center"><span className="mono text-[#9BFF4A]">{c.id}</span><div><p className="mono mb-3 text-white/35">{c.eyebrow}</p><h3 className="text-2xl font-black tracking-tight md:text-3xl">{c.title}</h3></div><div><p className="max-w-lg text-sm leading-7 text-white/50">{c.desc}</p><div className="mt-4 flex flex-wrap gap-2">{c.tags.map(t=><span key={t} className="border border-white/10 px-2 py-1 mono text-[8px] text-white/50">{t}</span>)}</div></div><span className="grid h-11 w-11 place-items-center border border-white/20 text-[#9BFF4A]"><ArrowUpRight size={20}/></span></article></InView>)}</div>
 </section>

 <section className="border-y border-white/10 bg-[#9BFF4A] text-black"><div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-16 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-24"><div><p className="mono mb-6">04 — PRONTO PARA O PRÓXIMO NÍVEL?</p><h2 className="text-5xl font-black leading-[.88] tracking-[-.08em] md:text-8xl">SUA IDEIA<br/>MERECE EXISTIR.</h2></div><div className="max-w-sm"><p className="mb-7 text-sm leading-7 text-black/65">Dê o primeiro passo para transformar curiosidade em criação. Vamos descobrir o que você pode fazer?</p><a href="#contato" className="inline-flex items-center gap-5 border border-black bg-black px-7 py-4 text-xs font-black tracking-widest text-[#9BFF4A] hover:bg-transparent hover:text-black">FALE COM A SLIME CODE <ArrowUpRight size={18}/></a></div></div></section>

 <footer id="contato" className="bg-[#070A08]"><div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-16 md:grid-cols-[1.2fr_.8fr_.8fr] md:px-12"><div><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center bg-[#9BFF4A] text-black"><Code2/></span><b className="tracking-[.15em]">SLIME<span className="text-[#9BFF4A]">CODE</span></b></div><p className="mt-6 max-w-sm text-sm leading-7 text-white/40">Educação, tecnologia e criatividade para quem quer ir além de usar o digital: quer criar com ele.</p></div><div><p className="mono mb-5 text-[#9BFF4A]">NAVEGUE</p><div className="flex flex-col gap-3 text-sm text-white/55"><a href="#sobre">A Slime Code</a><a href="#experiencias">O que você cria</a><a href="#trilhas">Formação</a><Link to="/login">Área do aluno</Link></div></div><div><p className="mono mb-5 text-[#9BFF4A]">FALE COM A GENTE</p><div className="flex flex-col gap-3 text-sm text-white/55"><a className="flex items-center gap-2" href="https://www.instagram.com/slimecodebr/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a className="flex items-center gap-2" href="mailto:slimecodebr@gmail.com"><Mail size={16}/> slimecodebr@gmail.com</a></div></div></div><div className="border-t border-white/10 px-5 py-5 text-center mono text-[8px] text-white/30">© {new Date().getFullYear()} SLIME CODE · PÁGINA EXPERIMENTAL</div></footer>
 </main>;
}
