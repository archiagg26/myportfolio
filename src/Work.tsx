import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Play,
  Pause,
} from "lucide-react";
import { projects, type Project } from "./projects";
import "./work.css";
const external = { target: "_blank", rel: "noopener noreferrer" };
function Actions({ p }: { p: Project }) {
  const [pdf, show] = useState(false);
  useEffect(() => {
    if (p.canva) return;
    const ctrl = new AbortController();
    fetch(p.deck, { method: "HEAD", signal: ctrl.signal })
      .then((r) =>
        show(
          r.ok &&
            r.headers.get("content-type")?.split(";")[0] === "application/pdf",
        ),
      )
      .catch(() => show(false));
    return () => ctrl.abort();
  }, [p]);
  return (
    <div className="productLinks">
      <a className="btn" href={p.live} {...external}>
        Live Website <ArrowUpRight size={18} />
      </a>
      {(p.canva || pdf) && (
        <a className="chip" href={p.canva || p.deck} {...external}>
          View Project Deck <ArrowUpRight size={16} />
        </a>
      )}
      {p.github && (
        <a className="chip" href={p.github} {...external}>
          GitHub <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}
function Gallery({ p }: { p: Project }) {
  const reduced = useReducedMotion();
  const [index, set] = useState(0);
  const [mode, play] = useState<"idle" | "hover" | "manual">("idle");
  const [ready, show] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  function stop() {
    video.current?.pause();
    play("idle");
    show(false);
  }
  function start(next: "hover" | "manual") {
    const el = video.current;
    if (!el) return;
    el.currentTime = 0;
    play(next);
    el.play().catch(() => {
      if (el.paused) stop();
    });
  }
  function move(step: number) {
    stop();
    set((i) => (i + step + p.images.length) % p.images.length);
  }
  return (
    <figure aria-label={p.title + " screenshots"} className="productGallery">
      <div
        className="productCanvas"
        data-project={p.title}
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const el = e.currentTarget,
            box = el.getBoundingClientRect();
          el.style.setProperty(
            "--shift-x",
            ((e.clientX - box.left) / box.width - 0.5) * 6 + "px",
          );
          el.style.setProperty(
            "--shift-y",
            ((e.clientY - box.top) / box.height - 0.5) * 5 + "px",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--shift-x");
          e.currentTarget.style.removeProperty("--shift-y");
        }}
      >
        <motion.div
          className="productFrame"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.54, ease: "easeOut" }}
        >
          <a
            className="productBar"
            href={p.live}
            {...external}
            aria-label={"Open " + p.title + " in a new tab"}
          >
            <span aria-hidden>● ● ●</span>
            {new URL(p.live).hostname}
            <ExternalLink size={15} />
          </a>
          <div
            className="productScreen"
            onPointerEnter={(e) => {
              if (
                p.video &&
                !index &&
                mode === "idle" &&
                e.pointerType === "mouse" &&
                matchMedia(
                  "(hover:hover) and (prefers-reduced-motion:no-preference)",
                ).matches
              )
                start("hover");
            }}
            onPointerLeave={() => {
              if (mode === "hover") stop();
            }}
          >
            <img
              key={index}
              loading="lazy"
              src={p.images[index].src}
              alt={p.title + " — " + p.images[index].label}
            />
            {p.video && (
              <video
                ref={video}
                src={p.video}
                muted
                playsInline
                preload="none"
                aria-hidden="true"
                onPlaying={() => show(true)}
                onEnded={stop}
                className={ready && mode !== "idle" ? "playing" : ""}
              />
            )}
          </div>
        </motion.div>
        {!index && p.mobile && (
          <motion.img
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, delay: 0.14, ease: "easeOut" }}
            className="productPhone"
            src={p.mobile}
            loading="lazy"
            alt={p.title + " mobile homepage"}
          />
        )}
      </div>
      <figcaption>
        <span aria-live="polite">
          0{index + 1} / 0{p.images.length}　{p.images[index].label}
        </span>
        {p.video && !index && (
          <button
            aria-label={mode === "idle" ? "Play preview" : "Pause preview"}
            onClick={() => (mode === "idle" ? start("manual") : stop())}
          >
            {mode === "idle" ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
        <button aria-label="Previous screenshot" onClick={() => move(-1)}>
          <ArrowLeft size={18} />
        </button>
        <button aria-label="Next screenshot" onClick={() => move(1)}>
          <ArrowRight size={18} />
        </button>
      </figcaption>
    </figure>
  );
}
export function Work() {
  return (
    <section id="work" className="blockSection" aria-labelledby="workTitle">
      <small>02 / Selected work</small>
      <div className="productIntro">
        <h2 id="workTitle">Things I've brought to life.</h2>
        <p>From ideas in my head to things on the internet.</p>
      </div>
      {projects.map((p, i) => (
        <article key={p.title} className="reveal">
          <Gallery p={p} />
          <div className="productCopy">
            <div className="productMeta">
              <span>0{i + 1}</span>
              {p.category}
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.notice && <strong>{p.notice}</strong>}
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {p.contribution && <p className="productRole">{p.contribution}</p>}
            <div className="productTags">
              {p.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Actions p={p} />
          </div>
        </article>
      ))}
    </section>
  );
}
