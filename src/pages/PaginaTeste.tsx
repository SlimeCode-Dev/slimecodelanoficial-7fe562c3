import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, Code2, Gamepad2, Boxes, Palette, Cpu,
  Menu, X, Sparkles, Terminal, Braces, Layers3, Rocket, ChevronRight,
  Instagram, Mail, GraduationCap, MonitorPlay
} from "lucide-react";

const green = "#39E58C";

const courses = [
  { icon: Gamepad2, number: "01", title: "Desenvolvimento de jogos", description: "Da primeira ideia ao jogo jogável: lógica, programação, mecânicas e criação de mundos.", tags: ["Game design", "Programação", "3D"] },
  { icon: Palette, number: "02", title: "Design e criação digital", description: "Transforme referências em experiências visuais com identidade, composição e criatividade.", tags: ["Design gráfico", "Pixel art", "UX/UI"] },
  { icon: Cpu, number: "03", title: "Informática e tecnologia", description: "Construa uma base tecnológica sólida e aprenda ferramentas úteis para estudar e criar.", tags: ["Informática", "Excel", "Word"] },
];

const floatingBits = [
  { label: "</>", x: "7%", y: "18%", delay: 0 },
  { label: "{ }", x: "83%", y: "16%", delay: 1.1 },
  { label: "0101", x: "76%", y: "72%", delay: 1.8 },
  { label: "✳", x: "14%", y: "76%", delay: 0.6 },
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export default function PaginaTeste() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="sc-test min-h-screen overflow-hidden bg-[#070A08] text-white selection:bg-[#39E58C] selection:text-[#07110B]">
      <style>{`
        .sc-test { font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
        .sc-test .grid-glow { background-image: linear-gradient(rgba(57,229,140,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(57,229,140,.055) 1px,transparent 1px); background-size: 52px 52px; mask-image: linear-gradient(to bottom,black,transparent 88%); }
        .sc-test .text-gradient { background: linear-gradient(100deg,#fff 8%,#a6f7ca 58%,#39E58C 100%); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .sc-test .glass { background:linear-gradient(145deg,rgba(18,27,22,.88),rgba(9,14,11,.76)); border:1px solid rgba(139,255,190,.13); box-shadow:inset 0 1px rgba(255,255,255,.035),0 20px 70px rgba(0,0,0,.24); backdrop-filter:blur(18px); }
        .sc-test .green-glow { box-shadow:0 0 24px rgba(57,229,140,.23),0 0 70px rgba(57,229,140,.08); }
        .sc-test .orb { filter:blur(1px); background:radial-gradient(circle,rgba(57,229,140,.22),rgba(57,229,140,0) 68%); }
        .sc-test .course-card { transition:transform .35s ease,border-color .35s ease,background .35s ease; }
        .sc-test .course-card:hover { transform:translateY(-7px); border-color:rgba(57,229,140,.48); background:linear-gradient(145deg,rgba(24,43,31,.96),rgba(10,17,13,.9)); }
        .sc-test .scanline { background:linear-gradient(transparent 50%,rgba(57,229,140,.025) 50%); background-size:100% 4px; }
        @keyframes sc-float { 0%,100%{transform:translate3d(0,0,0) rotate(-3deg)} 50%{transform:translate3d(0,-16px,0) rotate(3deg)} }
        @keyframes sc-pulse { 0%,100%{opacity:.45;transform:scale(.96)} 50%{opacity:1;transform:scale(1.04)} }
        @keyframes sc-marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .sc-test .float-bit { animation:sc-float 6s ease-in-out infinite; }
        .sc-test .pulse-dot { animation:sc-pulse 2.4s ease-in-out infinite; }
        .sc-test .marquee-track { animation:sc-marquee 28s linear infinite; }
        @media(prefers-reduced-motion:reduce){.sc-test *, .sc-test *::before,.sc-test *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
      `}</style>

      <header className="relative z-30 border-b border-white/[.07] bg-[#070A08]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#inicio" className="group flex items-center gap-3" aria-label="Slime Code início">
            <span className="green-glow grid h-10 w-10 place-items-center rounded-xl bg-[#39E58C] text-[#07110B]"><Code2 size={23} strokeWidth={2.8}/></span>
            <span className="text-[15px] font-black tracking-[.13em]">SLIME<span className="text-[#39E58C]">CODE</span><small className="mt-0.5 block text-[8px] font-semibold tracking-[.28em] text-white/40">EDUCAÇÃO • TECNOLOGIA • CRIAÇÃO</small></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            <a className="text-sm text-white/65 transition hover:text-[#39E58C]" href="#experiencia">A experiência</a>
            <a className="text-sm text-white/65 transition hover:text-[#39E58C]" href="#trilhas">Trilhas</a>
            <a className="text-sm text-white/65 transition hover:text-[#39E58C]" href="#metodo">Metodologia</a>
            <a className="text-sm text-white/65 transition hover:text-[#39E58C]" href="#contato">Contato</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link to="/login" className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-white/75 transition hover:border-[#39E58C]/50 hover:text-white">Área do aluno</Link>
            <a href="#trilhas" className="green-glow inline-flex items-center gap-2 rounded-xl bg-[#39E58C] px-4 py-2.5 text-sm font-bold text-[#07110B] transition hover:-translate-y-0.5">Explorar cursos <ArrowRight size={16}/></a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 text-[#39E58C] md:hidden" aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-white/10 bg-[#0A100C] px-6 py-5 md:hidden"><a onClick={closeMenu} href="#experiencia">A experiência</a><a onClick={closeMenu} href="#trilhas">Trilhas</a><a onClick={closeMenu} href="#metodo">Metodologia</a><Link onClick={closeMenu} to="/login">Área do aluno</Link><a onClick={closeMenu} href="#contato" className="font-bold text-[#39E58C]">Fale com a Slime Code</a></nav>}
      </header>

      <section id="inicio" className="relative isolate min-h-[690px] overflow-hidden border-b border-white/[.06]">
        <div className="grid-glow pointer-events-none absolute inset-0 -z-10"/>
        <div className="orb pointer-events-none absolute -right-40 top-0 -z-10 h-[650px] w-[650px]"/>
        <div className="orb pointer-events-none absolute -left-64 bottom-0 -z-10 h-[520px] w-[520px] opacity-60"/>
        {floatingBits.map((bit) => <motion.div key={bit.label} className="float-bit pointer-events-none absolute hidden select-none font-mono text-[#39E58C]/35 md:block" style={{left:bit.x,top:bit.y}} animate={reduce ? {} : {y:[0,-15,0],rotate:[-5,5,-5]}} transition={{duration:7,delay:bit.delay,repeat:Infinity,ease:"easeInOut"}}>{bit.label}</motion.div>)}
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 md:min-h-[690px] md:grid-cols-[1.05fr_.95fr] md:px-8 md:pb-28 md:pt-24">
          <div className="relative z-10">
            <Reveal><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#39E58C]/25 bg-[#39E58C]/[.07] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#8AF5B9]"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> O futuro começa quando você cria</div></Reveal>
            <Reveal delay={.08}><h1 className="max-w-3xl text-[clamp(3.2rem,7vw,6.5rem)] font-black leading-[.94] tracking-[-.065em]">Aprenda.<br/><span className="text-gradient">Crie.</span><br/>Jogue o <span className="relative inline-block text-[#39E58C]">futuro.<span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-[#39E58C]/50"/></span></h1></Reveal>
            <Reveal delay={.16}><p className="mt-8 max-w-xl text-base leading-8 text-white/60 md:text-lg">Tecnologia não é só o que você usa. É o que você pode imaginar, desenvolver e transformar em realidade. Descubra seu potencial criativo com a Slime Code.</p></Reveal>
            <Reveal delay={.24}><div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#trilhas" className="green-glow inline-flex items-center justify-center gap-3 rounded-xl bg-[#39E58C] px-7 py-4 text-sm font-extrabold text-[#06110A] transition hover:-translate-y-1">Conheça nossas trilhas <ArrowRight size={18}/></a><Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[.035] px-7 py-4 text-sm font-bold text-white transition hover:border-[#39E58C]/50 hover:bg-[#39E58C]/[.07]"><GraduationCap size={18}/> Área do aluno</Link></div></Reveal>
            <Reveal delay={.32}><div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-white/45"><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> Aprendizado prático</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> Criatividade em ação</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> Cultura gamer</span></div></Reveal>
          </div>

          <Reveal delay={.18} className="relative mx-auto w-full max-w-[570px]">
            <motion.div className="relative aspect-square max-h-[540px] w-full" animate={reduce ? {} : {y:[0,-9,0]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}>
              <div className="absolute inset-[8%] rounded-full border border-[#39E58C]/15"/>
              <div className="absolute inset-[17%] rounded-full border border-dashed border-[#39E58C]/20" style={{animation:"sc-spin 34s linear infinite"}}/>
              <div className="absolute inset-[25%] rounded-full bg-[#39E58C]/[.07] blur-2xl"/>
              <motion.div className="absolute left-1/2 top-1/2 grid h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[34px] border border-[#39E58C]/40 bg-gradient-to-br from-[#1b3e2b] via-[#102319] to-[#09120D] shadow-[0_0_90px_rgba(57,229,140,.16)]" animate={reduce ? {} : {rotate:[-3,3,-3]}} transition={{duration:8,repeat:Infinity,ease:"easeInOut"}}>
                <div className="absolute inset-3 rounded-[26px] border border-white/[.07]"/>
                <div className="relative text-center"><div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-3xl bg-[#39E58C] text-[#06110A] shadow-[0_0_50px_rgba(57,229,140,.35)]"><Code2 size={47} strokeWidth={2.6}/></div><div className="text-xl font-black tracking-[.16em]">SLIME CODE</div><div className="mt-1 font-mono text-[9px] tracking-[.28em] text-[#7BEFB0]">BUILD YOUR IDEAS</div></div>
              </motion.div>
              <motion.div className="glass absolute left-[2%] top-[18%] rounded-2xl p-4" animate={reduce ? {} : {y:[0,-10,0],rotate:[-4,-1,-4]}} transition={{duration:5.4,repeat:Infinity,ease:"easeInOut"}}><Terminal className="mb-2 text-[#39E58C]" size={22}/><span className="font-mono text-[10px] text-white/65">create<span className="text-[#39E58C]">()</span></span></motion.div>
              <motion.div className="glass absolute bottom-[14%] left-[3%] rounded-2xl p-4" animate={reduce ? {} : {y:[0,9,0],rotate:[3,0,3]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}}><Gamepad2 className="mb-2 text-[#39E58C]" size={23}/><span className="text-[10px] font-semibold text-white/70">GAME DESIGN</span></motion.div>
              <motion.div className="glass absolute right-[1%] top-[17%] rounded-2xl p-4" animate={reduce ? {} : {y:[0,10,0],rotate:[2,5,2]}} transition={{duration:5.8,repeat:Infinity,ease:"easeInOut"}}><Braces className="mb-2 text-[#39E58C]" size={22}/><span className="font-mono text-[10px] text-white/65">logic + code</span></motion.div>
              <motion.div className="glass absolute bottom-[13%] right-[2%] rounded-2xl p-4" animate={reduce ? {} : {y:[0,-8,0],rotate:[-2,1,-2]}} transition={{duration:5.1,repeat:Infinity,ease:"easeInOut"}}><Layers3 className="mb-2 text-[#39E58C]" size={22}/><span className="text-[10px] font-semibold text-white/70">CREATE WORLDS</span></motion.div>
              <div className="absolute left-1/2 top-[4%] h-2 w-2 rounded-full bg-[#39E58C] shadow-[0_0_20px_8px_rgba(57,229,140,.35)]"/>
            </motion.div>
          </Reveal>
        </div>
        <div className="scanline absolute inset-x-0 bottom-0 h-8 opacity-40"/>
      </section>

      <section id="experiencia" className="relative py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[.75fr_1.25fr] md:items-end md:px-8">
          <Reveal><p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#39E58C]">01 / Muito além das telas</p><h2 className="text-4xl font-black leading-tight tracking-[-.045em] md:text-5xl">Não seja só<br/>usuário. Seja<br/><span className="text-[#39E58C]">criador.</span></h2></Reveal>
          <Reveal delay={.12}><p className="max-w-2xl text-lg leading-8 text-white/55">Na Slime Code, o aprendizado acontece colocando a mão na massa. Você explora ferramentas, testa possibilidades, resolve desafios e transforma ideias em projetos reais — no seu ritmo e com acompanhamento.</p><a href="#metodo" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#39E58C] hover:gap-4">Descubra como funciona <ArrowRight size={16}/></a></Reveal>
        </div>
        <div className="mx-auto mt-16 grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-8">
          {[{n:"01",title:"Imagine",desc:"Tudo começa com uma ideia e a liberdade de experimentar.",icon:Sparkles},{n:"02",title:"Desenvolva",desc:"Aprenda conceitos e ferramentas enquanto constrói.",icon:Code2},{n:"03",title:"Compartilhe",desc:"Apresente suas criações e evolua a cada novo projeto.",icon:Rocket}].map((item,i)=><Reveal key={item.n} delay={i*.1}><div className="glass h-full rounded-2xl p-7"><div className="mb-10 flex items-center justify-between"><item.icon className="text-[#39E58C]" size={27}/><span className="font-mono text-xs text-white/25">{item.n} — 03</span></div><h3 className="text-2xl font-extrabold">{item.title}</h3><p className="mt-3 leading-7 text-white/50">{item.desc}</p></div></Reveal>)}
        </div>
      </section>

      <section id="trilhas" className="relative border-y border-white/[.06] bg-[#0B110D] py-24 md:py-32">
        <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#39E58C]/[.05] blur-[100px]"/>
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#39E58C]">02 / Escolha sua jornada</p><h2 className="max-w-xl text-4xl font-black tracking-[-.045em] md:text-5xl">Conhecimento que<br/><span className="text-gradient">vira criação.</span></h2></div><p className="max-w-sm text-sm leading-7 text-white/45">Trilhas para explorar a tecnologia, desenvolver habilidades e dar vida às suas ideias.</p></Reveal>
          <div className="grid gap-4 lg:grid-cols-3">{courses.map((course,i)=><Reveal key={course.number} delay={i*.1}><article className="course-card glass group h-full rounded-2xl p-7"><div className="mb-12 flex items-start justify-between"><div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#39E58C]/25 bg-[#39E58C]/[.08] text-[#39E58C] transition group-hover:bg-[#39E58C] group-hover:text-[#07110B]"><course.icon size={27}/></div><span className="font-mono text-xs text-white/25">SC / {course.number}</span></div><h3 className="text-2xl font-extrabold leading-tight">{course.title}</h3><p className="mt-4 min-h-[84px] text-sm leading-7 text-white/50">{course.description}</p><div className="mt-7 flex flex-wrap gap-2">{course.tags.map(tag=><span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white/55">{tag}</span>)}</div><div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-wider text-[#39E58C]"><span>Explorar trilha</span><ArrowDownRight size={18}/></div></article></Reveal>)}</div>
        </div>
      </section>

      <section id="metodo" className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
          <Reveal><p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#39E58C]">03 / Aprender fazendo</p><h2 className="text-4xl font-black leading-tight tracking-[-.045em] md:text-5xl">Seu próximo<br/>projeto começa<br/><span className="text-[#39E58C]">aqui.</span></h2><p className="mt-7 max-w-lg leading-8 text-white/55">Acreditamos que aprender tecnologia deve ser uma experiência ativa, criativa e acessível. Cada desafio é uma oportunidade de testar, errar, descobrir e evoluir.</p><div className="mt-9 space-y-4">{["Projetos práticos desde o início","Orientação para desenvolver autonomia","Criatividade, lógica e resolução de problemas"].map((x)=><div key={x} className="flex items-center gap-3 text-sm text-white/70"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#39E58C]/10 text-[#39E58C]"><ChevronRight size={15}/></span>{x}</div>)}</div></Reveal>
          <Reveal delay={.15}><div className="glass relative overflow-hidden rounded-[28px] p-7 md:p-10"><div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#39E58C]/10 blur-3xl"/><div className="relative"><div className="mb-10 flex items-center justify-between"><span className="font-mono text-[10px] tracking-[.2em] text-[#39E58C]">SLIMECODE / LAB</span><span className="flex items-center gap-2 text-[10px] text-white/35"><span className="h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> CREATIVE MODE ON</span></div><div className="rounded-2xl border border-white/10 bg-[#050806]/80 p-5 font-mono text-sm leading-8"><p className="text-white/30">// sua próxima ideia</p><p><span className="text-[#B78BFA]">const</span> <span className="text-[#8AF5B9]">ideia</span> = <span className="text-[#F3C77A]">"algo incrível"</span>;</p><p><span className="text-[#B78BFA]">function</span> <span className="text-[#8AF5B9]">criar</span>() {"{"}</p><p className="pl-5 text-white/60">aprender();</p><p className="pl-5 text-white/60">experimentar();</p><p className="pl-5 text-white/60">transformar(ideia);</p><p>{"}"}</p><div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-[#39E58C]"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#39E58C]"/> Pronto para compilar suas ideias</div></div><div className="mt-5 grid grid-cols-3 gap-3">{[{icon:Gamepad2,label:"GAMES"},{icon:Palette,label:"DESIGN"},{icon:Boxes,label:"3D & TECH"}].map(x=><div key={x.label} className="rounded-xl border border-white/[.07] bg-white/[.025] p-3 text-center"><x.icon className="mx-auto mb-2 text-[#39E58C]" size={19}/><span className="text-[9px] font-bold tracking-wider text-white/45">{x.label}</span></div>)}</div></div></div></Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-8 md:pb-32"><Reveal><div className="green-glow relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#39E58C]/30 bg-gradient-to-br from-[#163B27] via-[#0E2418] to-[#09110C] px-7 py-14 text-center md:px-16 md:py-20"><div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-[#39E58C]/15 blur-[80px]"/><div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#39E58C]/10 blur-[90px]"/><div className="relative"><div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-[#39E58C]/30 bg-[#39E58C]/10 text-[#8AF5B9]"><Rocket size={26}/></div><p className="mb-4 text-xs font-bold uppercase tracking-[.22em] text-[#8AF5B9]">Sua próxima fase começa agora</p><h2 className="mx-auto max-w-3xl text-3xl font-black tracking-[-.04em] md:text-5xl">Tem uma ideia? <span className="text-[#39E58C]">Vamos criar.</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">Entre em contato e descubra como começar sua jornada no universo da tecnologia e da criação.</p><a href="#contato" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#39E58C] px-7 py-4 text-sm font-extrabold text-[#06110A] transition hover:-translate-y-1">Quero saber mais <ArrowRight size={17}/></a></div></div></Reveal></section>

      <footer id="contato" className="border-t border-white/[.07] bg-[#050806]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[1.2fr_.8fr_.8fr] md:px-8"><div><a href="#inicio" className="inline-flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#39E58C] text-[#07110B]"><Code2 size={22}/></span><span className="font-black tracking-[.13em]">SLIME<span className="text-[#39E58C]">CODE</span></span></a><p className="mt-5 max-w-sm text-sm leading-7 text-white/40">Educação, tecnologia e criatividade para transformar ideias em experiências.</p></div><div><p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-white/35">Navegue</p><div className="flex flex-col gap-3 text-sm text-white/60"><a className="hover:text-[#39E58C]" href="#experiencia">A experiência</a><a className="hover:text-[#39E58C]" href="#trilhas">Trilhas</a><a className="hover:text-[#39E58C]" href="#metodo">Metodologia</a><Link className="hover:text-[#39E58C]" to="/login">Área do aluno</Link></div></div><div><p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-white/35">Conecte-se</p><div className="flex flex-col gap-3 text-sm text-white/60"><a className="flex items-center gap-3 hover:text-[#39E58C]" href="https://www.instagram.com/slimecodebr/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a className="flex items-center gap-3 hover:text-[#39E58C]" href="mailto:slimecodebr@gmail.com"><Mail size={16}/> slimecodebr@gmail.com</a></div></div></div>
        <div className="border-t border-white/[.06] px-5 py-5 text-center text-[11px] text-white/30">© {new Date().getFullYear()} Slime Code. Página experimental de identidade visual.</div>
      </footer>
    </main>
  );
}
