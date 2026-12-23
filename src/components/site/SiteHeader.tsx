import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import page04Logo from "@/assets/page04-logo";
import page04Games from "@/assets/page04-games.webp";
import page04Design from "@/assets/page04-design.webp";
import page04Computing from "@/assets/page04-computing.webp";
import page04English from "@/assets/page04-english.webp";

export type SiteHeaderActive =
  | "inicio"
  | "cursos"
  | "espaco"
  | "experiencia"
  | "loja"
  | "contato";

interface SiteHeaderProps {
  active?: SiteHeaderActive;
  /** Na main, a busca filtra os cursos na própria página. */
  onSearch?: (query: string) => void;
}

const COURSES = [
  {
    route: "/cursos/desenvolvimento-de-jogos",
    title: "Desenvolvimento de Jogos",
    desc: "Programação e criação de games",
    image: page04Games,
  },
  {
    route: "/cursos/design-grafico",
    title: "Design Gráfico",
    desc: "Arte e identidade visual",
    image: page04Design,
  },
  {
    route: "/cursos/informatica-basica",
    title: "Informática Básica",
    desc: "Computador sem medo",
    image: page04Computing,
  },
  {
    route: "/cursos/ingles",
    title: "Inglês",
    desc: "Conversação e games",
    image: page04English,
  },
] as const;

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&display=swap');
.sch{--green:#39ff14;--soft:#8dff57;--muted:#b3c8ae;--panel:#0b110b;--line:rgba(141,255,87,.16);--header-h:76px;position:sticky;top:0;z-index:70;border-bottom:1px solid transparent;background:linear-gradient(180deg,rgba(4,7,4,.9),rgba(4,8,4,.76));backdrop-filter:blur(16px);color:#f7fff4;font-family:Archivo,Arial,sans-serif;transition:background .3s,border-color .3s,box-shadow .3s}
.sch.scrolled{background:rgba(4,8,4,.94);border-color:var(--line);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.sch *{box-sizing:border-box;min-width:0}
.sch a{color:inherit;text-decoration:none}
.sch button,.sch input{font:inherit}
.sch button{cursor:pointer}
.sch :focus-visible{outline:3px solid var(--soft);outline-offset:3px;border-radius:8px}
.sch-wrap{width:min(1496px,100%);margin-inline:auto;padding-inline:clamp(18px,2.8vw,48px)}
.sch-nav{position:relative;display:flex;align-items:center;gap:32px;min-height:var(--header-h)}
.sch-brand{display:flex;align-items:center;gap:10px;min-height:48px;flex:none;font-size:1.5rem;font-weight:900;letter-spacing:-.04em;white-space:nowrap}
.sch-brand b{color:var(--green)}
.sch-logo{width:auto;height:38px;aspect-ratio:1184/1247;flex:none;object-fit:contain;overflow:visible;image-rendering:pixelated;filter:drop-shadow(0 0 10px rgba(57,255,20,.35))}
.sch-menu{display:flex;align-items:center;gap:4px;margin-left:auto}
.sch-menu>a,.sch-dropdown-btn{display:inline-flex;align-items:center;min-height:46px;padding:12px 18px;border:0;border-radius:999px;background:none;color:#dcebda;font-size:.97rem;font-weight:600;transition:background .2s,color .2s}
.sch-menu>a:hover,.sch-dropdown-btn:hover{background:rgba(57,255,20,.1);color:var(--soft)}
.sch-menu>a.active,.sch-dropdown-btn.active{background:rgba(57,255,20,.14);color:var(--soft);box-shadow:inset 0 0 0 1px rgba(57,255,20,.35)}
.sch-menu .sch-menu-cta{display:none}
.sch-dropdown-wrap{position:relative}
.sch-dropdown-btn{gap:6px}
.sch-dropdown-btn svg{transition:transform .25s}
.sch-dropdown-btn[aria-expanded="true"] svg{transform:rotate(180deg)}
.sch-dropdown{position:absolute;top:calc(100% + 12px);left:50%;z-index:80;display:grid;gap:4px;width:340px;padding:10px;border:1px solid rgba(57,255,20,.35);border-radius:20px;background:rgba(5,11,5,.98);box-shadow:0 40px 80px rgba(0,0,0,.65);opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,10px);transition:opacity .25s,transform .25s,visibility .25s}
.sch-dropdown:before{content:'';position:absolute;left:0;right:0;top:-16px;height:16px}
.sch-dropdown.open{opacity:1;visibility:visible;pointer-events:auto;transform:translate(-50%,0)}
.sch-dropdown a{display:flex;align-items:center;gap:13px;width:100%;padding:12px 14px;border-radius:14px;color:white;text-align:left;transition:background .2s}
.sch-dropdown a:hover,.sch-dropdown a[aria-current="page"]{background:rgba(57,255,20,.1)}
.sch-dropdown img{width:52px;height:52px;flex:none;border-radius:12px;object-fit:cover}
.sch-dropdown strong{display:block;font-size:.98rem}
.sch-dropdown small{display:block;margin-top:2px;color:var(--muted);font-size:.8rem;font-weight:600}
.sch-dropdown .go{margin-left:auto;color:var(--green);flex:none}
.sch-actions{display:flex;align-items:center;gap:12px}
.sch-icon-btn{display:grid;place-items:center;width:46px;height:46px;flex:none;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.03);color:white;transition:border-color .25s,color .25s,background .25s}
.sch-icon-btn:hover{border-color:var(--green);color:var(--green);background:rgba(57,255,20,.08)}
.sch-student{display:inline-flex;align-items:center;min-height:48px;padding:12px 24px;border-radius:999px;background:var(--green);color:#04150a;font-size:.93rem;font-weight:900;box-shadow:0 10px 34px rgba(57,255,20,.28);transition:transform .25s,box-shadow .25s}
.sch-student:hover{transform:translateY(-3px);box-shadow:0 18px 44px rgba(57,255,20,.42)}
.sch-burger{display:none}
.sch-searchbar{display:none;border-top:1px solid var(--line);background:rgba(4,8,4,.96)}
.sch-searchbar.open{display:block}
.sch-search-inner{display:flex;align-items:center;gap:12px;padding-top:18px;padding-bottom:6px}
.sch-search-inner input{width:100%;min-height:52px;padding:0 18px;border:1px solid var(--line);border-radius:14px;background:var(--panel);color:white;outline:none;font-size:1rem;transition:border-color .25s,box-shadow .25s}
.sch-search-inner input:focus{border-color:var(--green);box-shadow:0 0 0 4px rgba(57,255,20,.14)}
.sch-search-submit{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 24px;border:0;border-radius:999px;background:linear-gradient(160deg,var(--soft),var(--green) 55%,#22d80d);color:#04150a;font-size:.93rem;font-weight:800}
.sch-search-hints{display:flex;flex-wrap:wrap;align-items:center;gap:9px;padding-top:8px;padding-bottom:18px;color:var(--muted);font-size:.88rem;font-weight:600}
.sch-hint{min-height:38px;padding:8px 16px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.03);color:#dcebda;font-weight:700;font-size:.88rem;transition:.25s}
.sch-hint:hover{border-color:var(--green);color:var(--soft);background:rgba(57,255,20,.08)}
@media(max-width:1180px){
 .sch-nav{gap:18px}.sch-menu{gap:0}.sch-menu>a,.sch-dropdown-btn{padding-inline:12px;font-size:.9rem}.sch-student{padding-inline:18px}
}
@media(max-width:1020px){
 .sch{--header-h:70px}
 .sch-menu{display:none;position:absolute;top:calc(var(--header-h) + 10px);left:clamp(18px,2.8vw,48px);right:clamp(18px,2.8vw,48px);z-index:75;flex-direction:column;align-items:stretch;gap:4px;padding:14px;border:1px solid var(--line);border-radius:22px;background:rgba(5,10,5,.97);box-shadow:0 40px 80px rgba(0,0,0,.6)}
 .sch-menu.open{display:flex}
 .sch-menu>a,.sch-dropdown-btn{width:100%;min-height:54px;padding:16px;font-size:1.02rem}
 .sch-dropdown-btn{justify-content:space-between}
 .sch-dropdown-wrap{width:100%}
 .sch-dropdown{position:static;width:100%;margin:2px 0 8px;box-shadow:none;opacity:1;visibility:visible;pointer-events:auto;transform:none;display:none}
 .sch-dropdown.open{display:grid;transform:none}
 .sch-dropdown:before{display:none}
 .sch-menu .sch-menu-cta{display:flex;justify-content:center;margin-top:8px;background:var(--green);color:#04150a;font-weight:800}
 .sch-burger{display:grid}.sch-actions{margin-left:auto}
}
@media(max-width:640px){
 .sch-nav{gap:12px}.sch-student{display:none}.sch-brand{font-size:1.35rem}
 .sch-dropdown img{width:46px;height:46px}
 .sch-search-inner{flex-wrap:wrap}.sch-search-inner input{flex:1 1 200px}
}
@media(prefers-reduced-motion:reduce){
 .sch *,.sch *:before,.sch *:after{transition-duration:.01ms!important;scroll-behavior:auto!important}
}
/* Escala compacta (~80%) em monitores menores, igual à main: 1021–1600px */
@media(min-width:1021px) and (max-width:1600px){
 .sch{--header-h:62px}
 .sch-wrap{width:min(1184px,100%);padding-inline:clamp(16px,2.2vw,32px)}
 .sch-nav{gap:24px}
 .sch-brand{gap:8px;min-height:40px;font-size:1.22rem}
 .sch-logo{height:31px}
 .sch-menu>a,.sch-dropdown-btn{min-height:38px;padding:9px 14px;font-size:.84rem}
 .sch-actions{gap:10px}
 .sch-icon-btn{width:38px;height:38px}
 .sch-student{min-height:40px;padding:9px 19px;font-size:.82rem}
 .sch-dropdown{width:300px;padding:8px;border-radius:17px}
 .sch-dropdown a{gap:11px;padding:10px 12px;border-radius:12px}
 .sch-dropdown img{width:43px;height:43px;border-radius:10px}
 .sch-dropdown strong{font-size:.88rem}
 .sch-dropdown small{font-size:.72rem}
 .sch-search-inner{gap:10px;padding-top:14px}
 .sch-search-inner input{min-height:44px;padding:0 15px;font-size:.9rem}
 .sch-search-submit{min-height:40px;padding:9px 19px;font-size:.82rem}
 .sch-search-hints{gap:7px;padding-bottom:14px;font-size:.78rem}
 .sch-hint{min-height:32px;padding:6px 13px;font-size:.78rem}
}
`;

/**
 * HUD/header oficial da main. Usado igual na página principal, nas páginas
 * de curso e na loja para a identidade visual não mudar entre layouts.
 */
export default function SiteHeader({ active, onSearch }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const coursesButtonRef = useRef<HTMLButtonElement>(null);
  const coursesWrapRef = useRef<HTMLDivElement>(null);
  const coursesCloseTimer = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!coursesOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (coursesWrapRef.current && !coursesWrapRef.current.contains(event.target as Node)) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [coursesOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (coursesOpen) {
        setCoursesOpen(false);
        coursesButtonRef.current?.focus();
      } else if (searchOpen) {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [coursesOpen, menuOpen, searchOpen]);

  const closeMenus = () => {
    setCoursesOpen(false);
    setMenuOpen(false);
  };

  const submitSearch = (query = search) => {
    setSearch(query);
    setMenuOpen(false);
    if (onSearch) {
      onSearch(query);
      return;
    }
    const params = query.trim() ? `?busca=${encodeURIComponent(query.trim())}` : "";
    navigate(`/main${params}#cursos`);
  };

  const sectionLink = (section: string) => `/main#${section}`;
  const isActive = (section: SiteHeaderActive) => active === section;

  return (
    <header className={`sch ${scrolled ? "scrolled" : ""}`} data-site-header="main">
      <style>{styles}</style>
      <div className="sch-wrap sch-nav">
        <Link to="/main" className="sch-brand" aria-label="Slime Code — página principal" onClick={closeMenus}>
          <img className="sch-logo" src={page04Logo} alt="Logomarca Slime Code" />
          <span>Slime<b>Code</b></span>
        </Link>

        <nav className={`sch-menu ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
          <Link
            to={sectionLink("inicio")}
            className={isActive("inicio") ? "active" : ""}
            aria-current={isActive("inicio") ? "true" : undefined}
            onClick={closeMenus}
          >
            Início
          </Link>
          <div
            className="sch-dropdown-wrap"
            ref={coursesWrapRef}
            onMouseEnter={() => {
              if (coursesCloseTimer.current) {
                window.clearTimeout(coursesCloseTimer.current);
                coursesCloseTimer.current = null;
              }
              if (window.innerWidth > 1020) setCoursesOpen(true);
            }}
            onMouseLeave={() => {
              if (window.innerWidth <= 1020) return;
              if (coursesCloseTimer.current) window.clearTimeout(coursesCloseTimer.current);
              coursesCloseTimer.current = window.setTimeout(() => setCoursesOpen(false), 220);
            }}
          >
            <button
              ref={coursesButtonRef}
              type="button"
              className={`sch-dropdown-btn ${isActive("cursos") ? "active" : ""}`}
              aria-haspopup="true"
              aria-expanded={coursesOpen}
              aria-controls="sch-courses-dropdown"
              onClick={() => setCoursesOpen((value) => !value)}
            >
              Cursos <ChevronDown size={16} />
            </button>
            <div
              id="sch-courses-dropdown"
              className={`sch-dropdown ${coursesOpen ? "open" : ""}`}
              role="menu"
              aria-label="Cursos disponíveis"
            >
              {COURSES.map((course) => (
                <Link
                  key={course.route}
                  to={course.route}
                  role="menuitem"
                  aria-current={location.pathname === course.route ? "page" : undefined}
                  onClick={closeMenus}
                >
                  <img src={course.image} alt="" loading="lazy" />
                  <span>
                    <strong>{course.title}</strong>
                    <small>{course.desc}</small>
                  </span>
                  <ArrowRight className="go" size={18} />
                </Link>
              ))}
            </div>
          </div>
          <Link
            to={sectionLink("espaco")}
            className={isActive("espaco") ? "active" : ""}
            aria-current={isActive("espaco") ? "true" : undefined}
            onClick={closeMenus}
          >
            Espaço
          </Link>
          <Link
            to={sectionLink("experiencia")}
            className={isActive("experiencia") ? "active" : ""}
            aria-current={isActive("experiencia") ? "true" : undefined}
            onClick={closeMenus}
          >
            Experiência
          </Link>
          <Link
            to="/loja"
            className={isActive("loja") ? "active" : ""}
            aria-current={isActive("loja") ? "page" : undefined}
            onClick={closeMenus}
          >
            Loja
          </Link>
          <Link
            to={sectionLink("contato")}
            className={isActive("contato") ? "active" : ""}
            aria-current={isActive("contato") ? "true" : undefined}
            onClick={closeMenus}
          >
            Contatos
          </Link>
          <Link to="/login" className="sch-menu-cta" onClick={closeMenus}>
            Área do aluno
          </Link>
        </nav>

        <div className="sch-actions">
          <button
            ref={searchButtonRef}
            type="button"
            className="sch-icon-btn"
            onClick={() => setSearchOpen((value) => !value)}
            aria-label="Buscar cursos"
            aria-expanded={searchOpen}
            aria-controls="sch-searchbar"
          >
            <Search size={18} />
          </button>
          <Link to="/login" className="sch-student">Área do aluno</Link>
          <button
            ref={burgerRef}
            type="button"
            className="sch-icon-btn sch-burger"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div id="sch-searchbar" className={`sch-searchbar ${searchOpen ? "open" : ""}`}>
        <div className="sch-wrap sch-search-inner">
          <Search size={19} />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submitSearch(search);
            }}
            placeholder="Buscar: jogos, design, informática, inglês…"
            aria-label="Buscar cursos"
            autoComplete="off"
          />
          <button type="button" className="sch-search-submit" onClick={() => submitSearch(search)}>
            Buscar
          </button>
        </div>
        <div className="sch-wrap sch-search-hints">
          <span>Buscas rápidas:</span>
          {["jogos", "design", "informática", "inglês"].map((query) => (
            <button key={query} type="button" className="sch-hint" onClick={() => submitSearch(query)}>
              {query[0].toUpperCase() + query.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
