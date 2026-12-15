import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowUp, Menu, X, Heart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { me } from "./data";
import { Story, Work, Toolbox, Wins } from "./Sections";
import { Contact } from "./Desk";
import { Hero } from "./Cover";
import "@fontsource/anton/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/caveat/latin-600.css";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);
const links = ["About", "Work", "Contact"];
function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("Home");
  useEffect(() => {
    const update = () =>
      select(
        links
          .filter(
            (l) =>
              document.getElementById(l.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.45,
          )
          .at(-1) || "Home",
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a className="logo" href="#home" onClick={() => set(false)}>
        {me.signature}
        <Heart size={18} />
      </a>
      <nav className={open ? "open" : ""}>
        {links.map((l) => (
          <a
            key={l}
            aria-current={active === l ? "location" : undefined}
            onClick={() => set(false)}
            href={"#" + l.toLowerCase()}
          >
            {l}
          </a>
        ))}
      </nav>
      {me.available && (
        <a className="available" href="#contact" onClick={() => set(false)}>
          <i />
          Open to opportunities
        </a>
      )}
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function App() {
  const reduced = useReducedMotion();
  const [portrait, show] = useState(false);
  const [resume, set] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => show(true);
    img.src = me.hero;
    if (me.resume)
      fetch(me.resume, { method: "HEAD" })
        .then((r) =>
          set(
            r.ok &&
              !!r.headers.get("content-type")?.includes("application/pdf"),
          ),
        )
        .catch(() => set(false));
    const ctx = gsap.context(() => {
      if (reduced) return;
      document
        .querySelectorAll<HTMLElement>(".btn,#contact a")
        .forEach((el) => {
          el.onpointermove = (e) => {
            if (e.pointerType === "mouse") {
              const r = el.getBoundingClientRect();
              gsap.to(el, {
                x: (e.clientX - r.left - r.width / 2) * 0.1,
                y: (e.clientY - r.top - r.height / 2) * 0.17,
                overwrite: "auto",
              });
            }
          };
          el.onpointerleave = () => {
            gsap.to(el, { x: 0, y: 0 });
          };
        });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
        gsap.from(el, {
          y: 35,
          opacity: 0,
          duration: 0.65,
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        }),
      );
    });
    function move(e: PointerEvent) {
      if (!reduced && e.pointerType === "mouse")
        gsap.to(cursor.current, {
          x: e.clientX + 13,
          y: e.clientY + 9,
          opacity: 1,
          duration: 0.19,
          overwrite: true,
        });
    }
    window.addEventListener("pointermove", move);
    return () => {
      ctx.revert();
      img.onload = null;
      window.removeEventListener("pointermove", move);
    };
  }, [reduced, resume]);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={cursor} className="cursor" aria-hidden>
        ✦
      </div>
      <Header />
      <main>
        <Hero portrait={portrait} resume={resume} />
        <Story />
        <div className="marquee" aria-hidden>
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                React ✦ TypeScript ✦ Python ✦ UI/UX design ✦ Figma ✦ Digital
                storytelling ✦{" "}
              </span>
            ))}
          </div>
        </div>
        <Work />
        <Toolbox />
        <Wins />
        <Contact portrait={portrait} resume={resume} />
      </main>
      <footer>
        <span>© {me.name}</span>
        <span>
          Built with logic. Designed with feeling. <i className="beat">♡</i>
        </span>
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
import "./editorial.css";
