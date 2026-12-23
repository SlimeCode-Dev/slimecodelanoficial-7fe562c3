import { Link } from "react-router-dom";
import { useState, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Gamepad2,
  Boxes,
  Palette,
  PenTool,
  Image as ImageIcon,
  Film,
  Figma as FigmaIcon,
  Layers,
  Trophy,
  Target,
  Plus,
  Minus,
  Phone,
  Mail,
  Instagram,
  Globe,
  CheckCircle2,
  Users,
  Newspaper,
  Lightbulb,
  Trash2,
  PlusCircle,
  Play,
} from "lucide-react";

import { useLMS } from "@/contexts/LMSContext";
import { useSiteContent, getYoutubeId, type BlogCategory } from "@/contexts/SiteContentContext";
import { EditableText, EditableImage, EditableVideo, T } from "@/components/landing/Editable";
import heroCharacter from "@/assets/hero-character-reference.webp";

/* ------------------------------ Helpers ------------------------------ */

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const navLinks = [
  { label: "INÍCIO", href: "#home" },
  { label: "CURSOS", href: "#apresentacao", dropdown: true },
  { label: "ESPAÇO", href: "#blog" },
  { label: "LOJA", href: "/loja", isRoute: true },
  { label: "CONTATOS", href: "#contato" },
];

const courseMenu = [
  { label: "Desenvolvimento de Jogos", to: "/cursos/desenvolvimento-de-jogos" },
  { label: "Design Gráfico", to: "/cursos/design-grafico" },
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header id="home" className="sc02-header sticky top-0 z-50 bg-black">
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between px-4 md:px-8">
        <a href="#home" className="sc02-wordmark" aria-label="Slime Code - início">
          Slime<span>Code</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navLinks.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="group relative">
                <a href={item.href} className="sc02-nav-link">
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </a>
                <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden border border-[#36e900]/40 bg-black p-2 shadow-2xl">
                    {courseMenu.map((course) => (
                      <Link key={course.to} to={course.to} className="block px-4 py-3 text-sm text-white/80 transition-colors hover:bg-[#36e900]/10 hover:text-[#36e900]">
                        {course.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : item.isRoute ? (
              <Link key={item.label} to={item.href} className="sc02-nav-link">{item.label}</Link>
            ) : (
              <a key={item.label} href={item.href} className="sc02-nav-link">{item.label}</a>
            )
          )}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#blog" aria-label="Buscar novidades" className="text-white/80 transition-colors hover:text-[#36e900]">
            <Search className="h-5 w-5" />
          </a>
          <Link to="/login" className="sc02-student-link">Área do aluno</Link>
          <button className="text-[#36e900] md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Abrir menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-[#36e900]/20 bg-black px-5 py-5 md:hidden">
          {navLinks.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="flex flex-col gap-3">
                <a href={item.href} onClick={() => setOpen(false)} className="sc02-nav-link">{item.label}</a>
                <div className="ml-3 flex flex-col gap-3 border-l border-[#36e900]/30 pl-4">
                  {courseMenu.map((course) => (
                    <Link key={course.to} to={course.to} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-[#36e900]">{course.label}</Link>
                  ))}
                </div>
              </div>
            ) : item.isRoute ? (
              <Link key={item.label} to={item.href} onClick={() => setOpen(false)} className="sc02-nav-link">{item.label}</Link>
            ) : (
              <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="sc02-nav-link">{item.label}</a>
            )
          )}
          <Link to="/login" onClick={() => setOpen(false)} className="sc02-student-link w-fit">Área do aluno</Link>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const { currentUser } = useLMS();
  const { content, updateContent } = useSiteContent();
  const canEdit = currentUser?.role === "admin";
  const reduceMotion = useReducedMotion();
  const normalizedTitle = content.heroTitle.trim().replace(/\s+/g, " ");
  const titleParts = normalizedTitle.split(/\s+/);
  const isDevelopmentTitle = normalizedTitle.toUpperCase().startsWith("DESENVOLVIMENTO");
  const firstLine = isDevelopmentTitle ? "DESENVOLVIMENTO" : (titleParts.shift() || "DESENVOLVIMENTO");
  const secondLine = isDevelopmentTitle ? "DE JOGOS E DESIGN" : (titleParts.join(" ") || "DE JOGOS E DESIGN");
  const highlightWords = (line: string) =>
    line.split(/(JOGOS|DESIGN)/gi).map((part, index) =>
      /^(JOGOS|DESIGN)$/i.test(part)
        ? <span key={index} className="sc02-title-accent">{part}</span>
        : <span key={index}>{part}</span>
    );

  const quickCourses = [
    { label: "Inglês", href: "#contato" },
    { label: "Design Gráfico", href: "/cursos/design-grafico" },
    { label: "Crie Jogos", href: "/cursos/desenvolvimento-de-jogos" },
    { label: "Informática", href: "#contato" },
  ];

  return (
    <section className="sc02-hero">
      <div className="sc02-hero-copy">
        <span className="sc02-hero-kicker">
          <T id="hero.badge">CURSO DE PROGRAMAÇÃO DE JOGOS E DESIGN GRÁFICO</T>
        </span>

        <h1 className="sc02-hero-title">
          <span className="sc02-title-line">
            {canEdit ? (
              <EditableText
                as="span"
                canEdit={canEdit}
                value={firstLine}
                onChange={(value) => updateContent({ heroTitle: `${value} ${secondLine}` })}
              />
            ) : highlightWords(firstLine)}
          </span>
          <span className="sc02-title-line">
            {canEdit ? (
              <EditableText
                as="span"
                canEdit={canEdit}
                value={secondLine}
                onChange={(value) => updateContent({ heroTitle: `${firstLine} ${value}` })}
              />
            ) : highlightWords(secondLine)}
          </span>
        </h1>

        <p className="sc02-hero-description">
          <EditableText
            as="span"
            multiline
            canEdit={canEdit}
            value={content.heroDescription}
            onChange={(value) => updateContent({ heroDescription: value })}
          />
        </p>

        <div className="sc02-hero-actions">
          <a href="#apresentacao" className="sc02-primary-button">Nossos cursos</a>
          <a href="#contato" className="sc02-secondary-button">Entre em contato</a>
        </div>

        <div className="sc02-quick-courses" aria-label="Acesso rápido aos cursos">
          {quickCourses.map((course) => (
            <a key={course.label} href={course.href} className="sc02-quick-course">
              <span className="sc02-quick-course-label">{course.label}</span>
              <span className="sc02-quick-course-play"><Play className="h-6 w-6 fill-current" /></span>
            </a>
          ))}
        </div>
      </div>

      <div className="sc02-character-area">
        <div className="sc02-character-glow" />
        <motion.img
          src={heroCharacter}
          alt="Personagem Slime Code com notebook"
          className="sc02-character"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          animate={reduceMotion ? { y: 0 } : { y: [0, -13, 0] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "CURSO DE DESIGN GRÁFICO",
    "CURSO DE DESENVOLVIMENTO DE JOGOS",
    "CURSO DE TECNOLOGIA DA INFORMAÇÃO",
  ];
  const sequence = [...items, ...items, ...items, ...items];

  return (
    <div className="sc02-marquee overflow-hidden">
      <div className="slime-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {sequence.map((text, index) => (
          <span key={index} className="flex items-center gap-8">
            <span className="slime-outline-text text-2xl font-extrabold md:text-4xl">{text}</span>
            <span className="text-2xl text-[#36e900] md:text-4xl">⊛</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function CourseFeature({
  reverse,
  courseKey,
  alt,
  badge,
  age,
  icon,
  learn,
  to,
}: {
  reverse?: boolean;
  courseKey: "games" | "design";
  alt: string;
  badge: string;
  age: string;
  icon: ReactNode;
  learn: string[];
  to: string;
}) {
  const { currentUser } = useLMS();
  const { content, updateCourse } = useSiteContent();
  const canEdit = currentUser?.role === "admin";
  const course = content[courseKey];

  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <Reveal className={reverse ? "md:order-2" : ""}>
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl bg-[#3ddc84]/10 blur-2xl" />
          <EditableImage
            canEdit={canEdit}
            src={course.image}
            alt={alt}
            onChange={(img) => updateCourse(courseKey, { image: img })}
          >
            <img
              src={course.image}
              alt={alt}
              loading="lazy"
              className="relative w-full rounded-3xl border border-[#3ddc84]/40 object-cover"
            />
          </EditableImage>
        </div>
      </Reveal>

      <Reveal delay={0.1} className={reverse ? "md:order-1" : ""}>
        <div className="slime-card rounded-3xl p-6 md:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3ddc84]/50 px-3 py-1 text-xs font-semibold slime-neon">
              {icon} <T id={`${courseKey}.badge`}>{badge}</T>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3ddc84] px-3 py-1 text-xs font-bold text-black">
              <Users className="h-3.5 w-3.5" /> <T id={`${courseKey}.age`}>{age}</T>
            </span>
          </div>

          <h3 className="text-2xl font-extrabold md:text-3xl">
            <EditableText
              canEdit={canEdit}
              value={course.title}
              onChange={(v) => updateCourse(courseKey, { title: v })}
            />
          </h3>
          <p className="mt-1 font-semibold slime-neon">
            <EditableText
              canEdit={canEdit}
              value={course.subtitle}
              onChange={(v) => updateCourse(courseKey, { subtitle: v })}
            />
          </p>
          <p className="mt-4 text-white/70">
            <EditableText
              canEdit={canEdit}
              multiline
              value={course.description}
              onChange={(v) => updateCourse(courseKey, { description: v })}
            />
          </p>

          <ul className="mt-6 space-y-3">
            {learn.map((item, i) => (
              <li key={item} className="flex items-start gap-3 text-white/85">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 slime-neon" />
                <T id={`${courseKey}.learn.${i}`}>{item}</T>
              </li>
            ))}
          </ul>

          <Link
            to={to}
            className="slime-glow-btn mt-7 inline-flex items-center justify-center rounded-xl bg-[#3ddc84] px-7 py-3.5 font-bold text-black"
          >
            <T id={`${courseKey}.cta`}>Saiba mais</T>
          </Link>
        </div>
      </Reveal>
    </div>
  );
}


function Apresentacao() {
  return (
    <section id="apresentacao" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold md:text-4xl">
          <T id="apres.title1">SUA JORNADA COMEÇA AQUI! </T>
          <span className="slime-neon"><T id="apres.title2">CRIE SEUS JOGOS</T></span>
        </h2>
        <p className="mt-4 text-white/70">
          <T id="apres.subtitle" multiline>APRENDA PROGRAMAÇÃO ENQUANTO SE DIVERTE CRIANDO SEUS PRÓPRIOS JOGOS.</T>
        </p>
      </Reveal>

      <div className="space-y-16">
        <CourseFeature
          to="/cursos/desenvolvimento-de-jogos"
          courseKey="games"
          alt="Aluno criando jogos com a Slime Code"
          badge="DESENVOLVIMENTO DE JOGOS"
          age="A partir de 10 anos"
          icon={<Gamepad2 className="h-4 w-4" />}
          learn={[
            "Lógica de programação e pensamento computacional",
            "Criação de jogos 2D com Construct 3",
            "Programação e jogos 3D na Unity (C#)",
            "Modelagem e animação 3D com Blender",
            "Publicação do seu próprio jogo",
          ]}
        />

        <CourseFeature
          to="/cursos/design-grafico"
          reverse
          courseKey="design"
          alt="Aluno criando design gráfico com a Slime Code"
          badge="DESIGN GRÁFICO"
          age="A partir de 14 anos"
          icon={<Palette className="h-4 w-4" />}
          learn={[
            "Edição e tratamento de imagem no Photoshop",
            "Criação vetorial e logotipos no Illustrator",
            "Edição de vídeo e motion com Premiere & After Effects",
            "UX/UI e prototipagem no Figma",
            "Criação de conteúdo para social media",
          ]}
        />
      </div>
    </section>
  );
}



function Ferramentas() {
  const tools = [
    { name: "UNITY", icon: <Gamepad2 className="h-6 w-6" />, desc: "Criação de sistemas, programação, física, iluminação. Desenvolvimento 2D e 3D." },
    { name: "CONSTRUCT 3", icon: <Boxes className="h-6 w-6" />, desc: "Plataforma de criação de jogos baseada em HTML5. Lógica visual." },
    { name: "BLENDER", icon: <Layers className="h-6 w-6" />, desc: "Software de criação 3D para modelagem, texturização e animação." },
    { name: "UX / UI", icon: <Target className="h-6 w-6" />, desc: "Design de experiência e interface do usuário com navegação clara." },
    { name: "PHOTOSHOP", icon: <ImageIcon className="h-6 w-6" />, desc: "Edição de imagem, criação de texturas e artes digitais." },
    { name: "ILLUSTRATOR", icon: <PenTool className="h-6 w-6" />, desc: "Ferramenta de criação vetorial para logotipos e identidades visuais." },
    { name: "PREMIERE & AFTER EFFECTS", icon: <Film className="h-6 w-6" />, desc: "Edição de vídeos, efeitos visuais e motion design." },
    { name: "FIGMA", icon: <FigmaIcon className="h-6 w-6" />, desc: "Ferramenta de design colaborativo focada em UI/UX." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <Reveal className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold md:text-4xl">
          <T id="tools.title1">FERRAMENTAS </T><span className="slime-neon"><T id="tools.title2">UTILIZADAS</T></span>
        </h2>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((t, i) => (
          <Reveal key={t.name} delay={(i % 4) * 0.08}>
            <div className="slime-card h-full rounded-2xl p-6">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#3ddc84]/40 slime-neon">
                {t.icon}
              </span>
              <h3 className="text-lg font-bold slime-neon"><T id={`tool.${i}.name`}>{t.name}</T></h3>
              <p className="mt-2 text-sm text-white/70"><T id={`tool.${i}.desc`} multiline>{t.desc}</T></p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Modulos() {
  const modules = [
    { title: "CONSTRUCT V3", sub: "Lógica Visual e Jogos 2D" },
    { title: "UNITY V3", sub: "Programação Aplicada e Jogos 3D" },
    { title: "BLENDER V2", sub: "Modelagem 3D, Cenários e Animações" },
    { title: "UX/UI", sub: "Experiência de Foco no Usuário" },
    { title: "PHOTOSHOP V3", sub: "Artes, Texturas e Criação de Elementos" },
  ];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 md:px-8">
      <Reveal className="mb-12 text-center">
        <h2 className="text-2xl font-extrabold md:text-3xl">
          <T id="mod.title1">A IMPORTÂNCIA DE UM CURSO DE DESENVOLVIMENTO DE JOGOS NA </T>
          <span className="slime-neon"><T id="mod.title2">SLIME CODE</T></span>
        </h2>
      </Reveal>

      <div className="space-y-3">
        {modules.map((m, i) => {
          const isOpen = openIdx === i;
          return (
            <Reveal key={m.title} delay={i * 0.05}>
              <div className="slime-card overflow-hidden rounded-2xl">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold">
                    <T id={`mod.${i}.title`}>{m.title}</T>{" "}
                    <span className="font-normal text-white/50">| <T id={`mod.${i}.sub`}>{m.sub}</T></span>
                  </span>
                  <span className="slime-neon">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-white/70">
                    <T id={`mod.${i}.desc`} multiline>
                      Trilha completa com aulas práticas, projetos guiados e desafios para fixar o aprendizado.
                    </T>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Beneficios() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <Reveal className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold md:text-4xl">
          <T id="benef.title1">SOBRE O </T><span className="slime-neon"><T id="benef.title2">CURSO</T></span>
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="slime-card h-full rounded-3xl p-8">
            <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3ddc84]/40 slime-neon">
              <Trophy className="h-7 w-7" />
            </span>
            <h3 className="text-xl font-bold slime-neon"><T id="benef.card1.title">APRENDIZADO PROGRESSIVO</T></h3>
            <p className="mt-2 text-white/70"><T id="benef.card1.desc" multiline>Do básico ao avançado.</T></p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="slime-card h-full rounded-3xl p-8">
            <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3ddc84]/40 slime-neon">
              <Target className="h-7 w-7" />
            </span>
            <h3 className="text-xl font-bold slime-neon"><T id="benef.card2.title">AULAS PRÁTICAS E OBJETIVAS</T></h3>
            <p className="mt-2 text-white/70"><T id="benef.card2.desc" multiline>Aprenda fazendo, com foco no que importa.</T></p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contato() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contato" className="mx-auto max-w-3xl px-4 py-20 md:px-8">
      <Reveal className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold md:text-4xl">
          <T id="contato.title1">FALE </T><span className="slime-neon"><T id="contato.title2">CONOSCO</T></span>
        </h2>
        <p className="mt-3 text-white/70">
          <T id="contato.subtitle" multiline>Entre em contato para tirar dúvidas ou saber mais sobre o curso.</T>
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="slime-card space-y-4 rounded-3xl p-6 md:p-8"
        >
          <input
            required
            type="text"
            placeholder="Seu Nome"
            className="slime-input w-full rounded-xl px-4 py-3 text-white placeholder:text-white/40"
          />
          <input
            required
            type="email"
            placeholder="Seu Email"
            className="slime-input w-full rounded-xl px-4 py-3 text-white placeholder:text-white/40"
          />
          <textarea
            required
            rows={5}
            placeholder="Digite sua mensagem"
            className="slime-input w-full rounded-xl px-4 py-3 text-white placeholder:text-white/40"
          />
          <button
            type="submit"
            className="slime-glow-btn w-full rounded-xl bg-[#3ddc84] px-6 py-3.5 font-bold text-black"
          >
            <T id="contato.btn">ENVIAR MENSAGEM</T>
          </button>
          {sent && (
            <p className="text-center text-sm slime-neon">
              Mensagem enviada! Em breve entraremos em contato.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}

function Blog() {
  const { currentUser } = useLMS();
  const { content, addBlogItem, updateBlogItem, removeBlogItem } = useSiteContent();
  const canEdit = currentUser?.role === "admin";

  const [filter, setFilter] = useState<"all" | BlogCategory>("all");

  const categories: { key: "all" | BlogCategory; label: string; icon: ReactNode }[] = [
    { key: "all", label: "Tudo", icon: <Layers className="h-4 w-4" /> },
    { key: "portfolio", label: "Portfólio dos Alunos", icon: <Trophy className="h-4 w-4" /> },
    { key: "curiosidade", label: "Curiosidades", icon: <Lightbulb className="h-4 w-4" /> },
    { key: "video", label: "Vídeos da Turma", icon: <Film className="h-4 w-4" /> },
  ];

  const items =
    filter === "all" ? content.blog : content.blog.filter((b) => b.category === filter);

  const handleAdd = (category: BlogCategory) => {
    const title = window.prompt("Título:");
    if (!title || !title.trim()) return;
    const description = window.prompt("Descrição:") || "";
    if (category === "video") {
      const videoUrl = window.prompt("Cole o link do vídeo do YouTube:") || "";
      if (!getYoutubeId(videoUrl)) {
        window.alert("Link do YouTube inválido.");
        return;
      }
      addBlogItem({ category, title: title.trim(), description, videoUrl: videoUrl.trim() });
    } else {
      addBlogItem({ category, title: title.trim(), description });
    }
  };

  const catLabel: Record<BlogCategory, string> = {
    portfolio: "Portfólio",
    curiosidade: "Curiosidade",
    video: "Vídeo",
  };

  return (
    <section id="blog" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <Reveal className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#3ddc84]/50 px-4 py-1.5 text-xs font-semibold slime-neon">
          <Newspaper className="h-4 w-4" /> <T id="blog.badge">BLOG SLIME CODE</T>
        </span>
        <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">
          <T id="blog.title1">NOVIDADES E </T>
          <span className="slime-neon"><T id="blog.title2">PORTFÓLIO</T></span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/70">
          <T id="blog.subtitle" multiline>
            Trabalhos dos alunos, curiosidades de design e jogos, e momentos da turma em aula.
          </T>
        </p>
      </Reveal>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === c.key
                ? "border-[#3ddc84] bg-[#3ddc84] text-black"
                : "border-[#3ddc84]/40 text-white/80 hover:bg-[#3ddc84]/10 hover:text-[#3ddc84]"
            }`}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {/* Admin add buttons */}
      {canEdit && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          {(["portfolio", "curiosidade", "video"] as BlogCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleAdd(cat)}
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[#3ddc84]/60 px-4 py-2 text-sm font-semibold text-[#3ddc84] hover:bg-[#3ddc84]/10"
            >
              <PlusCircle className="h-4 w-4" /> Adicionar {catLabel[cat]}
            </button>
          ))}
        </div>
      )}

      {items.length === 0 ? (
        <p className="text-center text-white/50">Nenhum item nesta categoria ainda.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08}>
              <article className="slime-card group relative flex h-full flex-col overflow-hidden rounded-3xl">
                {item.category === "video" ? (
                  <EditableVideo
                    className="relative"
                    canEdit={canEdit}
                    url={item.videoUrl || ""}
                    onChange={(v) => updateBlogItem(item.id, { videoUrl: v })}
                  />
                ) : (
                  <EditableImage
                    canEdit={canEdit}
                    src={item.image || ""}
                    alt={item.title}
                    onChange={(img) => updateBlogItem(item.id, { image: img })}
                  >
                    {item.category === "portfolio" && !canEdit ? (
                      <Link to="/galeria-jogos" className="group/link block">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-48 w-full object-cover transition-transform group-hover/link:scale-105"
                        />
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#3ddc84] px-3 py-1 text-[11px] font-bold text-black opacity-0 transition-opacity group-hover/link:opacity-100">
                          Ver galeria
                        </span>
                      </Link>
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-48 w-full object-cover"
                      />
                    )}
                  </EditableImage>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#3ddc84]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide slime-neon">
                    {catLabel[item.category]}
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    <EditableText
                      canEdit={canEdit}
                      value={item.title}
                      onChange={(v) => updateBlogItem(item.id, { title: v })}
                    />
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    <EditableText
                      canEdit={canEdit}
                      multiline
                      value={item.description}
                      onChange={(v) => updateBlogItem(item.id, { description: v })}
                    />
                  </p>
                </div>

                {canEdit && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Remover este item do blog?")) removeBlogItem(item.id);
                    }}
                    aria-label="Remover item"
                    className="absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/50 bg-black/80 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#3ddc84]/20 bg-black/80">

      {/* Newsletter */}
      <div className="border-b border-[#3ddc84]/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:flex-row md:justify-between md:px-8 md:text-left">
          <h3 className="max-w-md text-2xl font-extrabold">
            <T id="footer.news1">SIGN UP TODAY TO GET THE LATEST </T>
            <span className="slime-neon"><T id="footer.news2">INSPIRATION</T></span>
          </h3>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md gap-3"
          >
            <input
              type="email"
              placeholder="Email"
              className="slime-input w-full rounded-xl px-4 py-3 text-white placeholder:text-white/40"
            />
            <button className="slime-glow-btn whitespace-nowrap rounded-xl bg-[#3ddc84] px-5 py-3 font-bold text-black">
              <T id="footer.subscribe">SUBSCRIBE NOW</T>
            </button>
          </form>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#3ddc84] font-extrabold text-black">
              S
            </span>
            <span className="font-extrabold">
              SLIME <span className="slime-neon">CODE</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-white/60">
            <T id="footer.about" multiline>Cursos de tecnologia, jogos e design que preparam para o amanhã.</T>
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-bold slime-neon"><T id="footer.col1.title">SOBRE O CURSO</T></h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><a href="#cursos" className="hover:text-[#3ddc84]"><T id="footer.col1.l1">Cursos</T></a></li>
            <li><a href="#apresentacao" className="hover:text-[#3ddc84]"><T id="footer.col1.l2">Metodologia</T></a></li>
            <li><a href="#contato" className="hover:text-[#3ddc84]"><T id="footer.col1.l3">Contato</T></a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold slime-neon"><T id="footer.col2.title">PÁGINAS ÚTEIS</T></h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><a href="#" className="hover:text-[#3ddc84]"><T id="footer.col2.l1">Termos de Uso</T></a></li>
            <li><a href="#" className="hover:text-[#3ddc84]"><T id="footer.col2.l2">Política de Privacidade</T></a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold slime-neon">BAIXE O APP</h4>
          <div className="space-y-3">
            <a href="#" className="flex items-center gap-3 rounded-xl border border-[#3ddc84]/40 px-4 py-2.5">
              <Globe className="h-6 w-6 slime-neon" />
              <span className="text-sm">
                <span className="block text-[10px] text-white/50">GET IT ON</span>
                Google Play
              </span>
            </a>
            <a href="#" className="flex items-center gap-3 rounded-xl border border-[#3ddc84]/40 px-4 py-2.5">
              <ShoppingBag className="h-6 w-6 slime-neon" />
              <span className="text-sm">
                <span className="block text-[10px] text-white/50">DOWNLOAD ON THE</span>
                App Store
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom contact */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-sm text-white/50 md:flex-row md:justify-between md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+5571981971680" className="flex items-center gap-1.5 hover:text-[#3ddc84]">
              <Phone className="h-4 w-4" /> 71 98197-1680
            </a>
            <a href="mailto:contato@slimecode.com.br" className="flex items-center gap-1.5 hover:text-[#3ddc84]">
              <Mail className="h-4 w-4" /> contato@slimecode.com.br
            </a>
            <a href="https://instagram.com/slimecode" className="flex items-center gap-1.5 hover:text-[#3ddc84]">
              <Instagram className="h-4 w-4" /> @slimecode
            </a>
          </div>
          <span>© {new Date().getFullYear()} Slime Code · slimecode.com.br</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ Page ------------------------------ */

export default function Landing02() {
  return (
    <div className="sc02 slime-font min-h-screen text-white">
<style>{`
        .sc02 { min-height:100vh; overflow-x:hidden; background:#000; color:#f7f7f7; font-family:Inter,Arial,sans-serif; }
        .sc02-header { background:rgba(0,0,0,.96); border-bottom:1px solid rgba(54,233,0,.12); backdrop-filter:blur(12px); }
        .sc02 :focus-visible { outline:2px solid #36e900; outline-offset:4px; }
        .sc02 [id] { scroll-margin-top:78px; }
        .sc02-wordmark { color:#fff; font-size:17px; font-weight:500; letter-spacing:-.04em; white-space:nowrap; }
        .sc02-wordmark span { color:#36e900; }
        .sc02-nav-link { display:inline-flex; align-items:center; gap:5px; color:#f5f5f5; font-size:13px; font-weight:500; transition:color .2s ease; }
        .sc02-nav-link:hover { color:#36e900; }
        .sc02-student-link { display:inline-flex; align-items:center; justify-content:center; min-width:136px; padding:10px 20px; border-radius:999px; background:#36e900; color:#050505; font-size:12px; font-weight:700; transition:transform .2s ease,background .2s ease; }
        .sc02-student-link:hover { transform:translateY(-2px); background:#56ff20; }
        .sc02-hero {
          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(340px, .92fr);
          align-items: center;
          gap: clamp(28px, 3.5vw, 58px);
          width: 100%;
          max-width: 1430px;
          min-height: calc(100svh - 122px);
          margin-inline: auto;
          padding: clamp(28px, 4.2vh, 46px) clamp(28px, 5.4vw, 86px) 28px;
          overflow: hidden;
          background: #000;
        }
        .sc02-hero:before { content:""; position:absolute; z-index:-2; inset:auto -7% -8% -7%; height:36%; background:linear-gradient(180deg,rgba(0,0,0,0),rgba(9,39,9,.72)); clip-path:polygon(0 45%,18% 62%,38% 76%,59% 39%,78% 18%,100% 34%,100% 100%,0 100%); }
        .sc02-hero:after { content:""; position:absolute; z-index:-2; right:-11%; bottom:-26%; width:62%; height:62%; border-radius:50%; background:radial-gradient(ellipse,rgba(40,190,0,.16),rgba(0,0,0,0) 68%); pointer-events:none; }
        .sc02-hero-copy { position:relative; z-index:2; align-self:center; width:100%; max-width:700px; margin:0; }
        .sc02-hero-kicker { display:block; margin-bottom:9px; color:#36e900; font-size:clamp(10px,.95vw,13px); font-weight:600; line-height:1.35; }
        .sc02-hero-title { display:flex; flex-direction:column; align-items:flex-start; margin:0; color:#fff; font-family:Inter,Arial,sans-serif; font-size:clamp(2.65rem,4vw,4.2rem); font-weight:900; letter-spacing:-.06em; line-height:1; text-transform:uppercase; }
        .sc02-title-line { display:block; width:max-content; max-width:100%; white-space:nowrap; }
        .sc02-title-accent { color:#36e900; }
        .sc02-hero-description { max-width:440px; margin-top:18px; color:#e3e3e3; font-size:clamp(12px,1vw,14px); font-weight:600; line-height:1.45; }
        .sc02-hero-actions { display:flex; flex-wrap:wrap; gap:14px; margin-top:22px; }
        .sc02-primary-button,.sc02-secondary-button { display:inline-flex; align-items:center; justify-content:center; min-height:44px; padding:0 25px; border-radius:9px; font-size:14px; font-weight:750; transition:transform .2s ease,background .2s ease,border-color .2s ease; }
        .sc02-primary-button { background:#36e900; color:#050505; }
        .sc02-primary-button:hover { transform:translateY(-2px); background:#56ff20; }
        .sc02-secondary-button { border:1px solid #36e900; color:#36e900; }
        .sc02-secondary-button:hover { transform:translateY(-2px); background:rgba(54,233,0,.10); }
        .sc02-quick-courses { display:grid; grid-template-columns:repeat(4,minmax(78px,106px)); gap:clamp(12px,1.5vw,21px); margin-top:clamp(30px,3.8vw,48px); }
        .sc02-quick-course { display:flex; flex-direction:column; align-items:center; gap:8px; min-width:0; }
        .sc02-quick-course-label { color:#fff; font-size:clamp(11px,.95vw,14px); font-weight:750; text-align:center; white-space:nowrap; }
        .sc02-quick-course-play { display:grid; width:100%; aspect-ratio:1.55/1; place-items:center; border-radius:10px; background:#36e900; color:white; transition:transform .2s ease,filter .2s ease; }
        .sc02-quick-course-play svg { width:26px; height:26px; padding:5px; border-radius:50%; background:rgba(0,160,0,.33); }
        .sc02-quick-course:hover .sc02-quick-course-play { transform:translateY(-3px); filter:brightness(1.1); }
        .sc02-character-area { position:relative; z-index:1; isolation:isolate; display:flex; align-self:center; align-items:center; justify-content:center; min-width:0; min-height:clamp(320px,54vh,520px); padding:8px 0; }
        .sc02-character-glow { position:absolute; width:min(82%,440px); aspect-ratio:1; border-radius:50%; background:radial-gradient(circle,rgba(51,255,0,.13),rgba(0,0,0,0) 70%); filter:blur(25px); pointer-events:none; }
        .sc02-character { position:relative; z-index:1; display:block; width:min(100%,500px); height:auto; max-height:min(66vh,560px); object-fit:contain; object-position:center; background:transparent; filter:drop-shadow(0 18px 34px rgba(24,170,0,.22)); mix-blend-mode:normal; will-change:transform; user-select:none; }
        .sc02-marquee { display:flex; min-height:56px; align-items:center; overflow:hidden; border-top:2px solid #36e900; border-bottom:2px solid #36e900; background:#000; }
        .sc02-marquee .slime-outline-text { position:relative; top:-3px; color:transparent !important; -webkit-text-stroke:1px #36e900; line-height:.92; }
        .sc02-section { background:#050705; }
        @media(max-width:1100px) {
          .sc02-hero { grid-template-columns:minmax(0,1.05fr) minmax(270px,.95fr); gap:22px; padding-left:4vw; padding-right:4vw; }
          .sc02-hero-title { font-size:clamp(2.55rem,4.1vw,3.6rem); }
          .sc02-character { width:min(100%,430px); max-height:58vh; }
        }
        @media(max-width:900px) {
          .sc02-hero { grid-template-columns:minmax(0,1fr) minmax(250px,.8fr); gap:18px; padding-left:4vw; padding-right:4vw; }
          .sc02-title-line { white-space:normal; }
          .sc02-hero-title { font-size:clamp(2.45rem,5.4vw,3.8rem); }
          .sc02-character-area { min-height:330px; }
          .sc02-character { width:min(100%,390px); max-height:54vh; }
          .sc02-quick-courses { grid-template-columns:repeat(4,minmax(64px,1fr)); }
        }
        @media(max-width:680px) {
          .sc02-header > div { height:60px; }
          .sc02-nav-link { font-size:12px; }
          .sc02-student-link { min-width:auto; padding:9px 14px; font-size:11px; }
          .sc02-hero { display:flex; min-height:auto; flex-direction:column; align-items:stretch; gap:0; padding:42px 22px 24px; }
          .sc02-hero-title { font-size:clamp(2.5rem,11vw,4.2rem); }
          .sc02-title-line { white-space:normal; }
          .sc02-character-area { min-height:250px; order:2; margin-top:0; }
          .sc02-character { width:min(84%,390px); max-height:350px; }
          .sc02-quick-courses { grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; margin-top:28px; }
          .sc02-quick-course-label { font-size:10px; white-space:normal; }
          .sc02-quick-course-play { border-radius:7px; }
          .sc02-quick-course-play svg { width:23px; height:23px; }
          .sc02-hero-actions { gap:10px; }
          .sc02-primary-button,.sc02-secondary-button { min-height:42px; padding:0 16px; font-size:12px; }
        }
        @media(prefers-reduced-motion:reduce) {
          .sc02 * { scroll-behavior:auto !important; }
          .sc02-character { animation:none !important; }
        }
      `}</style>
      <Header />
      <Hero />
      <Marquee />
      <Apresentacao />
      <Ferramentas />
      <Modulos />
      <Beneficios />
      <Blog />
      <Contato />
      <Footer />
    </div>
  );
}
