import { useState, useRef, useEffect, type ReactNode } from "react";

import {
  X,
  Folder,
  FolderOpen,
} from "lucide-react";
import { skills, wins } from "./data";
function Modal({
  children,
  close,
  label,
}: {
  children: ReactNode;
  close: () => void;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="p-5 md:p-10">
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export { Story } from "./About";
export {Work} from "./Work";
export function Toolbox() {
  const [active, set] = useState<keyof typeof skills>("Programming");
  return (
    <section className="toolbox blockSection text-center">
      <small>03 / Skills</small>
      <h2>
        My creative <em>toolbox.</em>
      </h2>
      <div className="folders">
        {(Object.keys(skills) as (keyof typeof skills)[]).map((k) => (
          <button key={k} aria-pressed={active === k} onClick={() => set(k)}>
            {active === k ? <FolderOpen /> : <Folder />}
            {k}
          </button>
        ))}
      </div>
      <div key={active} className="tools" aria-live="polite">
        {skills[active].join("   ✦   ")}
      </div>
    </section>
  );
}
export function Wins() {
  const [win, set] = useState<(typeof wins)[number]>();
  return (
    <section id="achievements" className="blockSection blush">
      <small>04 / Achievements</small>
      <h2>
        Little wins, <em>big feelings.</em>
      </h2>
      <div className="wins reveal">
        {wins.map((w, i) => (
          <article key={w.title}>
            {w.photo ? (
              <img loading="lazy" alt={w.title} src={w.photo} />
            ) : (
              <span className="awardNo">0{i + 1}</span>
            )}
            <h3>{w.result}</h3>
            <strong>{w.title}</strong>
            <div className="fact">{w.date}</div>
            {w.certificate && (
              <button className="chip" onClick={() => set(w)}>
                View certificate
              </button>
            )}
          </article>
        ))}
      </div>
      {win && (
        <Modal label={win.title} close={() => set(undefined)}>
          <img alt={win.title + " certificate"} src={win.certificate} />
        </Modal>
      )}
    </section>
  );
}
