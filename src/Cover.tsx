import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, CodeXml, Heart } from "lucide-react";
import gsap from "gsap";
import { me } from "./data";

function Line({
  word,
  foreground = false,
}: {
  word: string;
  foreground?: boolean;
}) {
  const ref = useRef<SVGTextElement>(null);
  useEffect(() => {
    const fit = () => {
      const el = ref.current;
      if (!el) return;
      const { x, width } = el.getBBox();
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = "100px Anton";
      const metrics = ctx.measureText(word.toUpperCase());
      const y = -metrics.actualBoundingBoxAscent;
      const height = metrics.actualBoundingBoxDescent - y;
      el.ownerSVGElement!.setAttribute(
        "viewBox",
        [x, y, width, height].join(" "),
      );
    };
    fit();
    document.fonts.load("100px Anton").then(fit);
  }, []);
  return (
    <div className={"line " + word + (foreground ? " front" : "")} aria-hidden>
      <svg preserveAspectRatio="none">
        <text ref={ref}>{word}</text>
      </svg>
    </div>
  );
}
export function Arrow() {
  return (
    <svg className="penArrow" viewBox="0 0 155 78" aria-hidden>
      <path
        d="M5 9C6 55 82 55 65 26S16 89 148 49L126 45M148 49L133 65"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Hero({
  resume,
  portrait,
}: {
  resume: boolean;
  portrait: boolean;
}) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from(".logo", { clipPath: "inset(0 100% 0 0)", duration: 0.38 })
        .from(
          ".creative",
          { xPercent: -95, duration: 0.65, ease: "power3.out" },
          0.22,
        )
        .from(
          ".developer:not(.front)",
          { xPercent: 95, duration: 0.65, ease: "power3.out" },
          0.22,
        )
        .from(
          ".subject",
          { yPercent: 110, duration: 0.75, ease: "power3.out" },
          0.46,
        )
        .from(".front", { clipPath: "inset(0 100% 0 0)", duration: 0.48 }, 0.9)
        .from(
          ".aside,.stamp,.mark",
          { opacity: 0, duration: 0.35, stagger: 0.04 },
          1,
        )
        .from(
          ".actions .btn",
          { opacity: 0, y: 15, stagger: 0.1, duration: 0.32 },
          1.27,
        );
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(".creative svg", { xPercent: -45 }, 0)
        .to(".developer svg", { xPercent: 45 }, 0)
        .to(".subject img", { scale: 0.56, yPercent: 45 }, 0);
    });
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section
      id="home"
      className={portrait ? "real" : "standin"}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const x = e.clientX / innerWidth - 0.5,
          y = e.clientY / innerHeight - 0.5;
        gsap.to(".subject", { x: x * 17, duration: 0.65, overwrite: "auto" });
        gsap.to(".aside", {
          x: -x * 14,
          y: -y * 10,
          duration: 0.65,
          overwrite: "auto",
        });
      }}
    >
      <h1>
        Hey, I'm {me.name}!<span className="sr-only"> Creative Developer</span>
      </h1>
      <Line word="creative" />
      <Line word="developer" />
      <div className="subject">
        <img
          fetchPriority="high"
          src={portrait ? me.hero : "/images/cherries.svg"}
          alt={portrait ? me.name : "Glossy red cherries, portrait placeholder"}
        />
      </div>
      <Line word="developer" foreground />
      <div className="aside personal">
        Not your average
        <br /> tech girl.
        <Arrow />
      </div>
      <div className="aside logic">
        A little logic.
        <br />A lot of magic. <span>✧</span>
      </div>
      <div className="aside location">Based in Delhi, India.</div>
      <div className="aside now">
        Currently turning
        <br /> ideas into reality.
      </div>
      <div className="stamp">
        <svg viewBox="0 0 110 110">
          <defs>
            <path
              id="ring"
              d="M55 55m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"
            />
          </defs>
          <text>
            <textPath href="#ring" textLength="250">
              DESIGNED WITH FEELING • BUILT WITH LOGIC •{" "}
            </textPath>
          </text>
        </svg>
        <Heart fill="currentColor" />
      </div>
      <CodeXml className="mark" />
      <span className="spark">✦</span>
      <div className="actions">
        <a className="btn" href="#work">
          Explore My Work <ArrowDownRight size={19} />
        </a>
        {resume && (
          <a className="btn outlineBtn" href={me.resume} download>
            <Download size={16} />
            Download Resume
          </a>
        )}
        {!portrait && <small>Portrait placeholder</small>}
      </div>
    </section>
  );
}
