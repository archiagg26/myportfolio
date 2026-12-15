import { Arrow } from "./Cover";
import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, ArrowUpRight, Download, Check } from "lucide-react";
import { me } from "./data";
export function Contact({
  resume,
  portrait,
}: {
  resume: boolean;
  portrait: boolean;
}) {
  const [copied, copy] = useState("");
  return (
    <section id="contact" className="blockSection">
      <div className="split">
        <div>
          <div className="contactPortrait">
            {portrait ? (
              <img src={me.hero} loading="lazy" alt={me.name} />
            ) : (
              <span>
                Portrait
                <br /> placeholder
              </span>
            )}
            <Arrow />
          </div>
          <h2>
            LET'S MAKE
            <br />
            SOMETHING COOL.
          </h2>
          <p>
            Whether it's an opportunity, a creative idea, a collaboration, or
            just a hello — I'd love to hear from you.
          </p>
        </div>
        <motion.div
          className="contactLinks"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>Get in touch ♡</h3>
          <div className="contactMail">
            <a href={"mailto:" + me.email}>{me.email}</a>
            <button
              aria-label="Copy email"
              title="Copy email"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(me.email);
                  copy("Copied!");
                } catch {
                  copy("Select the email address to copy it.");
                }
              }}
            >
              {copied === "Copied!" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <span role="status">{copied}</span>
          {[
            ["LinkedIn", me.linkedin],
            ["GitHub", me.github],
          ].map(
            ([label, url]) =>
              url && (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <ArrowUpRight />
                </a>
              ),
          )}
          {resume && (
            <a
              className="btn"
              href={me.resume}
              download="Archi-Aggarwal-Resume.pdf"
            >
              Download Resume <Download size={18} />
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
