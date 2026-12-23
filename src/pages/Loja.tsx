import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Gamepad2, GraduationCap, Monitor,
  Search, ShieldCheck, Store as StoreIcon, X, Zap,
} from "lucide-react";
import { useLMS } from "@/contexts/LMSContext";
import { useStore, PRODUCT_CATEGORIES, Product } from "@/contexts/StoreContext";
import { T } from "@/components/landing/Editable";
import ProductCard from "@/components/store/ProductCard";
import ProductDetailsModal from "@/components/store/ProductDetailsModal";
import AdminStorePanel from "@/components/store/AdminStorePanel";
import page04Logo from "@/assets/page04-logo";
import SiteHeader from "@/components/site/SiteHeader";

const PILLS = ["Todos", ...PRODUCT_CATEGORIES] as const;

// Imagens de demonstração (HQ da página 04) usadas como exemplo visual
// apenas quando o produto ainda não tem foto real (placeholder).
const DEMO_IMAGE_LOADERS: Record<string, () => Promise<{ default: string }>> = {
  "Camisas Personalizadas": () => import("@/assets/page04-design-hq"),
  "Mochilas": () => import("@/assets/page04-gamehouse-hq"),
  "Mouse Pads": () => import("@/assets/page04-games-hq"),
  "PCs Montados": () => import("@/assets/page04-computing-hq"),
};

const hasRealImage = (product: Product) =>
  Boolean(product.image) && !product.image.includes("placehold.co");

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');
.loja04{--bg:#040604;--bg2:#070b07;--panel:#0b110b;--panel2:#101810;--green:#39ff14;--soft:#8dff57;--muted:#a9bda6;--line:rgba(141,255,87,.16);--max:1400px;--gutter:clamp(18px,3.4vw,48px);background:var(--bg);color:#f7fff4;font-family:Archivo,Arial,sans-serif;min-height:100vh;overflow-x:hidden}
.loja04 *{box-sizing:border-box;min-width:0}
.loja04 img{display:block;max-width:100%}
.loja04 a{color:inherit;text-decoration:none}
.loja04 button,.loja04 input{font:inherit}
.loja04 button{cursor:pointer}
.loja04 :focus-visible{outline:2px solid var(--green);outline-offset:4px}
.loja04 .wrap{width:min(calc(var(--max) + (var(--gutter) * 2)),100%);margin-inline:auto;padding-inline:var(--gutter)}
.loja04 h1,.loja04 h2,.loja04 .display{font-family:Anton,'Arial Narrow',sans-serif;font-weight:400;letter-spacing:.01em;text-transform:uppercase;line-height:.98;margin:0}
.loja04 h2{font-size:clamp(2.1rem,5vw,3.6rem)}
.loja04 .green{color:var(--green)}
.loja04 .eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--soft);font:700 .72rem/1.5 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
.loja04 .eyebrow:before{content:'';width:9px;height:11px;background:var(--green);border-radius:60% 60% 60% 60%/80% 80% 45% 45%;box-shadow:0 0 14px rgba(57,255,20,.8)}
.loja04 .lead{max-width:62ch;color:var(--muted);font-size:1.05rem;line-height:1.65}
.loja04 section{position:relative;padding:clamp(56px,6vw,92px) 0}
.loja04 .section-head{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:22px;margin-bottom:38px}
.loja04 .section-head .lead{margin:14px 0 0}
.loja04 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:14px 26px;border:0;border-radius:15px;font-size:.96rem;font-weight:800;transition:transform .25s,box-shadow .25s,background .25s}
.loja04 .btn:hover{transform:translateY(-3px)}
.loja04 .btn-green{background:linear-gradient(160deg,var(--soft),var(--green) 55%,#22d80d);color:#04150a;box-shadow:0 10px 34px rgba(57,255,20,.24)}
.loja04 .btn-green:hover{box-shadow:0 18px 44px rgba(57,255,20,.38)}
.loja04 .btn-ghost{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.22);color:#f7fff4}
.loja04 .btn-ghost:hover{border-color:var(--green);color:var(--soft)}
.loja04-header{position:sticky;top:0;z-index:50;border-bottom:1px solid rgba(141,255,87,.14);background:rgba(4,8,4,.9);backdrop-filter:blur(16px)}
.loja04-nav{display:flex;align-items:center;gap:22px;min-height:72px}
.loja04-brand{display:flex;align-items:center;gap:10px;font-size:1.35rem;font-weight:900;letter-spacing:-.04em;white-space:nowrap}
.loja04-brand b{color:var(--green)}
.loja04-logo{width:auto;height:38px;aspect-ratio:1184/1247;flex:none;object-fit:contain;overflow:visible;image-rendering:pixelated;filter:drop-shadow(0 0 10px rgba(57,255,20,.35))}
.loja04-menu{display:flex;align-items:center;gap:5px;margin-left:auto}
.loja04-menu a{padding:11px 13px;border-radius:999px;color:#dcebda;font-size:.9rem;font-weight:700;transition:.2s}
.loja04-menu a:hover{background:rgba(57,255,20,.1);color:var(--soft)}
.loja04-menu a.active{background:rgba(57,255,20,.14);color:var(--soft)}
.loja04-hero{padding:clamp(34px,5vh,64px) 0 0;background:radial-gradient(900px 520px at 85% 10%,rgba(57,255,20,.14),transparent 65%),radial-gradient(700px 460px at 5% 90%,rgba(57,255,20,.08),transparent 65%),var(--bg)}
.loja04-hero-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(24px,4vw,64px);align-items:center}
.loja04-hero h1{font-size:clamp(3rem,6.4vw,6rem);margin:18px 0}
.loja04-hero-ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.loja04-hero-points{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:26px;color:#dcebda;font-size:.92rem;font-weight:700}
.loja04-hero-points span{display:inline-flex;align-items:center;gap:8px}
.loja04-hero-points svg{color:var(--green)}
.loja04-mascot{position:relative;justify-self:center;width:min(520px,100%)}
.loja04-mascot:before{content:'';position:absolute;inset:10% 2% 4%;background:radial-gradient(closest-side,rgba(57,255,20,.30),transparent 72%);filter:blur(10px)}
.loja04-mascot img{position:relative;width:100%;filter:drop-shadow(0 30px 45px rgba(0,0,0,.55));animation:loja04-bob 2.8s ease-in-out infinite;will-change:transform}
.loja04-mascot-loading{aspect-ratio:1;display:grid;place-items:center;color:var(--soft);font:700 .75rem 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase}
@keyframes loja04-bob{0%,100%{transform:translateY(-14px)}50%{transform:translateY(14px)}}
@keyframes loja04-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
.loja04-hero-copy>*{animation:loja04-rise .85s cubic-bezier(.22,.8,.3,1) both}
.loja04-hero-copy>*:nth-child(2){animation-delay:.1s}
.loja04-hero-copy>*:nth-child(3){animation-delay:.2s}
.loja04-hero-copy>*:nth-child(4){animation-delay:.3s}
.loja04-hero-copy>*:nth-child(5){animation-delay:.4s}
.loja04-marquee{margin-top:clamp(30px,4.5vh,52px);overflow:hidden;padding:14px 0;border-block:2px solid var(--green);background:rgba(57,255,20,.04);transform:rotate(-.35deg) scale(1.01)}
.loja04-marquee-track{display:flex;gap:44px;width:max-content;animation:loja04-scroll 28s linear infinite;font:400 1.4rem Anton,sans-serif;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;color:transparent;-webkit-text-stroke:1.1px var(--green)}
.loja04-marquee-track span{display:flex;align-items:center;gap:44px}
.loja04-marquee-track i{color:var(--green);font-style:normal;-webkit-text-stroke:0}
@keyframes loja04-scroll{to{transform:translateX(-50%)}}
.loja04-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:16px;margin-bottom:30px}
.loja04-search{position:relative;flex:1 1 280px;max-width:520px}
.loja04-search svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--soft)}
.loja04-search input{width:100%;min-height:54px;padding:14px 46px 14px 48px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.04);color:white}
.loja04-search input::placeholder{color:#7d9279}
.loja04-search input:focus{outline:2px solid var(--green);outline-offset:2px}
.loja04-search-clear{position:absolute;right:8px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:rgba(57,255,20,.12);color:var(--soft)}
.loja04-pills{display:flex;flex-wrap:wrap;gap:10px}
.loja04-pill{min-height:46px;padding:11px 20px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.03);color:#dcebda;font-weight:800;transition:.25s}
.loja04-pill:hover{border-color:rgba(57,255,20,.55);color:var(--soft);transform:translateY(-2px)}
.loja04-pill[aria-pressed="true"]{background:var(--green);border-color:var(--green);color:#04150a;box-shadow:0 12px 30px rgba(57,255,20,.3)}
.loja04-results{margin-left:auto;color:var(--muted);font:700 .8rem 'JetBrains Mono',monospace}
.loja04-demo-note{margin:-8px 0 26px;color:var(--muted);font-size:.9rem;line-height:1.6}
.loja04-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.loja04-empty{padding:clamp(44px,7vw,80px);border:1px dashed rgba(141,255,87,.4);border-radius:32px;background:radial-gradient(600px 300px at 50% 0%,rgba(57,255,20,.12),transparent 70%),var(--panel);text-align:center}
.loja04-empty img{width:110px;height:auto;aspect-ratio:1184/1247;object-fit:contain;image-rendering:pixelated;margin:0 auto 20px;animation:loja04-bob 2.8s ease-in-out infinite;will-change:transform}
.loja04-empty h3{margin:0 0 10px;font-size:1.6rem;font-weight:900}
.loja04-empty p{margin:0 auto 26px;max-width:46ch;color:var(--muted);line-height:1.65}
.loja04-benefits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.loja04-benefit{padding:32px;border:1px solid var(--line);border-radius:26px;background:linear-gradient(170deg,var(--panel2),var(--panel));transition:transform .3s,border-color .3s}
.loja04-benefit:hover{transform:translateY(-6px);border-color:rgba(57,255,20,.55)}
.loja04-benefit .ic{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--green);color:#04150a;box-shadow:0 14px 30px rgba(57,255,20,.3)}
.loja04-benefit h3{margin:18px 0 8px;font-size:1.3rem;font-weight:900}
.loja04-benefit p{margin:0;color:var(--muted);line-height:1.65}
.loja04-final-box{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:40px;align-items:center;overflow:hidden;padding:clamp(42px,6vw,76px);border-radius:36px;background:linear-gradient(135deg,var(--soft),var(--green) 48%,#1fc40c);color:#04150a}
.loja04-final-box h2{position:relative;font-size:clamp(2.5rem,5vw,4.6rem)}
.loja04-final-box p{position:relative;max-width:52ch;color:#0a2d12;font-size:1.05rem;font-weight:650;line-height:1.65}
.loja04-final-ctas{position:relative;display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
.loja04-btn-dark{background:#04150a;color:white}
.loja04-btn-outline{background:transparent;border:2px solid rgba(4,21,10,.55);color:#04150a}
.loja04-final-mascot{position:relative;justify-self:center;width:min(380px,100%)}
.loja04-final-mascot img{width:100%;filter:drop-shadow(0 30px 40px rgba(4,40,8,.45));animation:loja04-bob 2.8s ease-in-out infinite;will-change:transform}
.loja04 .loja04-modal-title{font-family:Archivo,Arial,sans-serif;font-weight:900;text-transform:none;font-size:clamp(1.7rem,3vw,2.4rem);line-height:1.12}
.loja04-footer{border-top:1px solid var(--line);background:var(--bg2);padding:64px 0 34px}
.loja04-foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:44px}
.loja04-footer p{color:var(--muted);line-height:1.65;max-width:44ch}
.loja04-footer h3{margin:0 0 16px;font-size:1rem;font-weight:900;text-transform:uppercase;letter-spacing:.06em}
.loja04-footer ul{list-style:none;margin:0;padding:0;display:grid;gap:11px}
.loja04-footer ul a{color:#dcebda;font-weight:650}
.loja04-footer ul a:hover{color:var(--soft)}
.loja04-foot-bottom{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-top:48px;padding-top:24px;border-top:1px solid var(--line);color:var(--muted);font-size:.88rem}
@media(max-width:1180px){.loja04-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:900px){
 .loja04-hero-grid{grid-template-columns:1fr}
 .loja04-mascot{width:min(380px,88%)}
 .loja04-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .loja04-benefits{grid-template-columns:1fr}
 .loja04-final-box{grid-template-columns:1fr;padding:42px 26px}
 .loja04-final-mascot{width:min(300px,86%)}
 .loja04-foot-grid{grid-template-columns:1fr}
 .loja04-menu a:not(.active){display:none}
}
@media(max-width:560px){
 .loja04 section{padding:52px 0}
 .loja04-hero{padding-top:30px}
 .loja04-hero h1{font-size:clamp(2.6rem,13vw,3.4rem)}
 .loja04-hero-points{display:none}
 .loja04-hero-ctas .btn{flex:1}
     .loja04-grid{grid-template-columns:1fr}
 .loja04-results{margin-left:0}
}
@media(prefers-reduced-motion:reduce){
 .loja04 *, .loja04 *:before,.loja04 *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
 .loja04-marquee-track{animation:none}
 /* bob do mascote sempre ativo, mesmo com "reduzir movimento" ligado (pedido do Yuri) */
 .loja04 .loja04-mascot img,.loja04 .loja04-empty img,.loja04 .loja04-final-mascot img{animation-name:loja04-bob!important;animation-duration:2.8s!important;animation-timing-function:ease-in-out!important;animation-iteration-count:infinite!important;animation-delay:0s!important}
}

/* ===== Escala compacta (~80%) em monitores menores: 1021–1600px =====
   Mesma escala da main (Landing04): a 100% de zoom em 1440x900 deve
   parecer o zoom de 80% (conteúdo ~20% menor, mais respiro lateral).
   Mobile (≤1020px) e telas grandes (>1600px) intactos. */
@media(min-width:1021px) and (max-width:1600px){
 .loja04{--max:1120px;--gutter:clamp(16px,2.2vw,32px)}
 .loja04 section{padding:clamp(46px,4.8vw,74px) 0}
 .loja04 h2{font-size:clamp(1.9rem,3.4vw,3.1rem)}
 .loja04 .eyebrow{font-size:.64rem}
 .loja04 .lead{font-size:.92rem;line-height:1.62}
 .loja04 .section-head{gap:18px;margin-bottom:31px}
 .loja04 .section-head .lead{margin-top:12px}
 .loja04 .btn{min-height:44px;padding:12px 24px;border-radius:14px;font-size:.88rem}
 .loja04-hero-grid{gap:clamp(20px,3.2vw,52px)}
 .loja04-hero h1{font-size:clamp(2.5rem,5.2vw,4.9rem);margin:15px 0}
 .loja04-hero-ctas{gap:12px;margin-top:24px}
 .loja04-hero-points{gap:8px 21px;margin-top:21px;font-size:.82rem}
 .loja04-mascot{width:min(420px,100%)}
 .loja04-marquee{margin-top:clamp(24px,3.6vh,42px);padding:12px 0}
 .loja04-marquee-track{gap:36px;font-size:1.15rem}
 .loja04-marquee-track span{gap:36px}
 .loja04-toolbar{gap:13px;margin-bottom:24px}
 .loja04-search{flex-basis:230px;max-width:440px}
 .loja04-search svg{left:13px}
 .loja04-search input{min-height:45px;padding:11px 40px 11px 42px;border-radius:14px;font-size:.94rem}
 .loja04-search-clear{width:32px;height:32px}
 .loja04-pills{gap:8px}
 .loja04-pill{min-height:39px;padding:9px 17px;font-size:.88rem}
 .loja04-results{font-size:.74rem}
 .loja04-demo-note{margin:-6px 0 21px;font-size:.82rem}
 .loja04-grid{gap:19px}
 /* cards de produto (ProductCard, classes utilitárias) na mesma escala */
 .loja04-grid>div{border-radius:21px}
 .loja04-grid>div>div:first-child>span{padding:3px 9px;font-size:9px}
 .loja04-grid>div>div:last-child{padding:17px}
 .loja04-grid h3{font-size:.98rem}
 .loja04-grid>div>div:last-child>div:nth-of-type(2)>p:first-child{font-size:1.28rem}
 .loja04-grid>div>div:last-child>button{margin-top:17px;padding:10px 14px;border-radius:13px;font-size:.8rem}
 .loja04-empty{padding:clamp(36px,5.6vw,66px);border-radius:26px}
 .loja04-empty img{width:90px;margin-bottom:16px}
 .loja04-empty h3{font-size:1.35rem}
 .loja04-empty p{margin-bottom:21px;font-size:.94rem}
 .loja04-benefits{gap:16px}
 .loja04-benefit{padding:26px;border-radius:21px}
 .loja04-benefit .ic{width:45px;height:45px;border-radius:13px}
 .loja04-benefit h3{margin:15px 0 7px;font-size:1.1rem}
 .loja04-benefit p{font-size:.92rem;line-height:1.62}
 .loja04-final-box{gap:32px;padding:clamp(36px,4.8vw,64px);border-radius:29px}
 .loja04-final-box h2{font-size:clamp(2.15rem,4.2vw,3.8rem)}
 .loja04-final-box p{font-size:.93rem;line-height:1.62}
 .loja04-final-ctas{gap:11px;margin-top:23px}
 .loja04-final-mascot{width:min(310px,100%)}
 /* modal de detalhes do produto na mesma escala */
 .loja04>.fixed>div{max-width:730px;border-radius:26px}
 .loja04>.fixed>div>div>div:first-child{border-radius:26px 0 0 26px}
 .loja04 .loja04-modal-title{font-size:clamp(1.45rem,2.5vw,2rem)}
 .loja04-footer{padding:52px 0 28px}
 .loja04-foot-grid{gap:36px}
 .loja04-brand{font-size:1.18rem}
 .loja04-logo{height:31px}
 .loja04-footer p{font-size:.92rem;line-height:1.62}
 .loja04-footer h3{margin-bottom:13px;font-size:.88rem}
 .loja04-footer ul{gap:9px}
 .loja04-footer ul a{font-size:.92rem}
 .loja04-foot-bottom{margin-top:38px;padding-top:19px;font-size:.8rem}
}
`;

export default function Loja() {
  const { currentUser } = useLMS();
  const { products } = useStore();
  const isAdmin = currentUser?.role === "admin";

  const [activeCat, setActiveCat] = useState<string>("Todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [adminMode, setAdminMode] = useState(false);
  const [mascotSrc, setMascotSrc] = useState<string | null>(null);
  const [demoImages, setDemoImages] = useState<Record<string, string>>({});
  const [selectedIsDemo, setSelectedIsDemo] = useState(false);

  useEffect(() => {
    let alive = true;
    import("@/assets/page04-mascot-4k")
      .then((mod) => { if (alive) setMascotSrc(mod.default); })
      .catch(() => undefined);
    Object.entries(DEMO_IMAGE_LOADERS).forEach(([cat, load]) => {
      load()
        .then((mod) => { if (alive) setDemoImages((prev) => ({ ...prev, [cat]: mod.default })); })
        .catch(() => undefined);
    });
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCat === "Todos" || p.category === activeCat;
      const matchQuery = p.name.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [products, activeCat, query]);

  // Produto exibido: foto real quando existe; senão, imagem de demonstração rotulada.
  const displayProduct = (product: Product): { product: Product; isDemo: boolean } => {
    if (hasRealImage(product)) return { product, isDemo: false };
    const demo = demoImages[product.category];
    return demo
      ? { product: { ...product, image: demo }, isDemo: true }
      : { product, isDemo: false };
  };

  return (
    <div className="loja04">
      <style>{styles}</style>

      <SiteHeader active="loja" />

      {/* Hero gamer/educacional */}
      <section className="loja04-hero">
        <div className="wrap">
          <div className="loja04-hero-grid">
            <div className="loja04-hero-copy">
              <span className="eyebrow"><T id="loja.banner.badge">COLEÇÃO GAMER & TECH</T></span>
              <h1><T id="loja.banner.title">Loja Slime Code</T></h1>
              <T as="p" className="lead" id="loja.banner.description" multiline>
                Camisas personalizadas, mochilas, mouse pads e PCs montados com a
                identidade neon da Slime Code. Estilo, performance e qualidade
                para o seu setup.
              </T>
              <div className="loja04-hero-ctas">
                <a href="#produtos" className="btn btn-green">
                  <StoreIcon size={19} /> <T id="loja.banner.cta">Ver produtos</T> <ArrowRight size={18} />
                </a>
                {isAdmin && (
                  <button onClick={() => setAdminMode((v) => !v)} className="btn btn-ghost">
                    {adminMode ? <><StoreIcon size={19} /> Ver Vitrine</> : <><ShieldCheck size={19} /> Admin Store</>}
                  </button>
                )}
              </div>
              <div className="loja04-hero-points">
                <span><Gamepad2 size={18} /> Tema gamer de verdade</span>
                <span><GraduationCap size={18} /> Feito para quem aprende criando</span>
                <span><Zap size={18} /> Identidade neon Slime Code</span>
              </div>
            </div>
            <div className="loja04-mascot">
              {mascotSrc
                ? <img src={mascotSrc} alt="Mascote Slime Code de pele verde com laptop" />
                : <div className="loja04-mascot-loading" aria-hidden="true">Slime Code</div>}
            </div>
          </div>
        </div>
        <div className="loja04-marquee" aria-hidden="true">
          <div className="loja04-marquee-track">
            {[0, 1, 2, 3].map((n) => (
              <span key={n}>
                Camisas personalizadas <i>✦</i> Mochilas <i>✦</i> Mouse pads <i>✦</i> PCs montados <i>✦</i> Loja Slime Code <i>✦</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {adminMode && isAdmin ? (
        <section>
          <div className="wrap">
            <AdminStorePanel />
          </div>
        </section>
      ) : (
        <>
          {/* Produtos */}
          <section id="produtos">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Vitrine Slime Code</span>
                  <h2><T id="loja.produtos.heading">Nossos Produtos</T></h2>
                </div>
                <Link to="/main" className="btn btn-ghost">
                  <ArrowLeft size={18} /> Voltar ao site
                </Link>
              </div>

              <div className="loja04-toolbar">
                <div className="loja04-search">
                  <Search size={20} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar produtos..."
                    aria-label="Buscar produtos"
                  />
                  {query && (
                    <button type="button" className="loja04-search-clear" onClick={() => setQuery("")} aria-label="Limpar busca">
                      <X size={17} />
                    </button>
                  )}
                </div>
                <div className="loja04-pills" role="group" aria-label="Filtrar por categoria">
                  {PILLS.map((pill) => (
                    <button
                      key={pill}
                      type="button"
                      className="loja04-pill"
                      aria-pressed={activeCat === pill}
                      onClick={() => setActiveCat(pill)}
                    >
                      {pill}
                    </button>
                  ))}
                </div>
                <span className="loja04-results" aria-live="polite">
                  {filtered.length === 1 ? "Mostrando 1 produto" : `Mostrando ${filtered.length} produtos`}
                </span>
              </div>

              {filtered.some((p) => displayProduct(p).isDemo) && (
                <p className="loja04-demo-note">
                  As imagens marcadas como “demonstração” são exemplos visuais
                  do universo Slime Code enquanto as fotos reais dos produtos
                  não são cadastradas.
                </p>
              )}

              {filtered.length === 0 ? (
                <div className="loja04-empty">
                  <img src={page04Logo} alt="" aria-hidden="true" />
                  <h3>Nenhum item nessa fase</h3>
                  <p>
                    Não encontramos produtos para essa busca ou categoria.
                    Limpe os filtros e explore a vitrine completa da Slime Code.
                  </p>
                  <button
                    type="button"
                    className="btn btn-green"
                    onClick={() => { setQuery(""); setActiveCat("Todos"); }}
                  >
                    Ver todos os produtos <ArrowRight size={18} />
                  </button>
                </div>
              ) : (
                <div className="loja04-grid">
                  {filtered.map((p) => {
                    const { product: shown, isDemo } = displayProduct(p);
                    return (
                      <ProductCard
                        key={p.id}
                        product={shown}
                        isDemoImage={isDemo}
                        onView={(prod) => { setSelected(prod); setSelectedIsDemo(isDemo); }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Benefícios educacionais */}
          <section aria-label="Por que comprar na Slime Code">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Mais que uma loja</span>
                  <h2>Equipe seu setup para <span className="green">aprender e jogar</span></h2>
                  <p className="lead">
                    Os produtos da Slime Code nascem no mesmo espaço onde você
                    aprende a criar jogos, design e tecnologia.
                  </p>
                </div>
              </div>
              <div className="loja04-benefits">
                <article className="loja04-benefit">
                  <span className="ic"><Monitor size={27} /></span>
                  <h3>Setup para criar</h3>
                  <p>Equipamentos e acessórios pensados para quem programa, desenha, estuda e joga — tudo no mesmo ritmo.</p>
                </article>
                <article className="loja04-benefit">
                  <span className="ic"><GraduationCap size={27} /></span>
                  <h3>Identidade de aluno</h3>
                  <p>Camisas e itens personalizados com a marca Slime Code para você carregar a escola com você.</p>
                </article>
                <article className="loja04-benefit">
                  <span className="ic"><Gamepad2 size={27} /></span>
                  <h3>Espírito Game House</h3>
                  <p>Comprar aqui é entrar no clima da Game House: diversão, comunidade e tecnologia andando juntas.</p>
                </article>
              </div>
            </div>
          </section>

          {/* CTA final */}
          <section style={{ paddingTop: 8 }}>
            <div className="wrap">
              <div className="loja04-final-box">
                <div>
                  <span className="eyebrow" style={{ color: "#07320b" }}>Próxima fase</span>
                  <h2>Pronto para equipar seu setup?</h2>
                  <p>
                    Escolha seus itens na vitrine ou venha conhecer os cursos e
                    a Game House da Slime Code. Aprender e jogar combinam.
                  </p>
                  <div className="loja04-final-ctas">
                    <a href="#produtos" className="btn loja04-btn-dark">Ver produtos <ArrowRight size={18} /></a>
                    <Link to="/main#cursos" className="btn loja04-btn-outline">Conhecer os cursos</Link>
                  </div>
                </div>
                <div className="loja04-final-mascot">
                  {mascotSrc && <img src={mascotSrc} alt="" aria-hidden="true" loading="lazy" />}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer no estilo da página 04 */}
      <footer className="loja04-footer">
        <div className="wrap">
          <div className="loja04-foot-grid">
            <div>
              <div className="loja04-brand">
                <img className="loja04-logo" src={page04Logo} alt="Logomarca Slime Code" />
                <span>Slime<b>Code</b></span>
              </div>
              <p>
                Escola de tecnologia e criação — e Game House. Aprenda a
                programar, desenhar, usar o computador e falar inglês em um
                espaço feito para jogar e criar.
              </p>
            </div>
            <div>
              <h3>Loja</h3>
              <ul>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <a href="#produtos" onClick={() => setActiveCat(cat)}>{cat}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Slime Code</h3>
              <ul>
                <li><Link to="/main">Página inicial</Link></li>
                <li><Link to="/main#cursos">Cursos</Link></li>
                <li><Link to="/main#espaco">Game House</Link></li>
                <li><Link to="/login">Área do aluno</Link></li>
                <li><Link to="/main">Site principal</Link></li>
              </ul>
            </div>
          </div>
          <div className="loja04-foot-bottom">
            <span>© Slime Code — Loja oficial</span>
            <span>Aprenda criando. Jogue aprendendo.</span>
          </div>
        </div>
      </footer>

      <ProductDetailsModal product={selected} isDemoImage={selectedIsDemo} onClose={() => setSelected(null)} />
    </div>
  );
}
