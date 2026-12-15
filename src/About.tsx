import { useState } from "react";
import { me } from "./data";
import "./about.css";

const sides = [
  [
    "The Engineer",
    "I like breaking a messy problem into small pieces until I can build something that works.",
  ],
  [
    "The Designer",
    "I’m the one nudging a button a few pixels, then clicking it again to see how it feels.",
  ],
  [
    "The Entrepreneur",
    "My favourite starting point for a product is hearing someone say, “I wish there were an easier way to do this.”",
  ],
  [
    "The Storyteller",
    "When I plan a campaign, I start with the one line I want someone to remember tomorrow.",
  ],
];

function ObjectArt({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 146"
      stroke="#492127"
      strokeWidth="2.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#fff5dc"
    >
      {
        [
          <g key="pc">
            <path
              d="M55 20L77 10H166Q173 10 173 19V96L153 110H55Z"
              fill="#e77d94"
            />
            <rect
              x="38"
              y="17"
              width="118"
              height="94"
              rx="10"
              fill="#ffb6c4"
            />
            <rect x="49" y="26" width="96" height="61" rx="9" />
            <rect x="54" y="30" width="86" height="52" rx="7" fill="#471e2d" />
            <path
              d="M81 46L69 56 81 66M103 40L91 72M113 46L125 56 113 66"
              fill="none"
              stroke="#ffc8d1"
              strokeWidth="5"
            />
            <path d="M109 98H141M162 39V64M167 37V62" strokeWidth="4" />
            <circle cx="53" cy="98" r="4" fill="#be1236" />
            <path d="M42 111H149L158 134V140H19V133Z" fill="#e57f96" />
            <path d="M42 111H149L158 134H19Z" />
            <path
              d="M48 118H137M40 124H142M67 130H112"
              strokeDasharray="5 5"
              strokeWidth="3"
            />
            <path
              d="M15 18V40M5 29H25M177 110V126M169 118H185"
              stroke="#a51c30"
            />
          </g>,
          <g key="palette">
            <path
              d="M112 116C125 99 146 129 169 102C204 60 140 4 82 17C11 30 0 108 61 132C84 141 104 137 112 116Z"
              fill="#df8192"
            />
            <path d="M111 108C124 91 144 121 167 94C202 52 138 -2 80 11C9 24 -2 100 59 124C82 133 103 129 111 108Z" />
            <ellipse
              cx="83"
              cy="95"
              rx="16"
              ry="11"
              fill="#ec9aac"
              transform="rotate(30 83 95)"
            />
            {["#ae1231", "#ff9aaf", "#f5bd4c", "#ac96da", "#639687"].map(
              (c, i) => (
                <ellipse
                  key={c}
                  cx={[43, 60, 91, 125, 152][i]}
                  cy={[77, 44, 29, 37, 65][i]}
                  rx="12"
                  ry="10"
                  fill={c}
                />
              ),
            )}
            <path d="M54 137L144 54 155 66Q68 140 54 137Z" fill="#b61236" />
            <path d="M130 67L148 50 159 61 142 77Z" />
            <path
              d="M148 50Q146 34 168 29Q180 27 182 14Q189 55 159 61Z"
              fill="#562b34"
            />
            <path
              d="M163 44Q181 35 182 14Q195 55 163 44"
              fill="#ff9bae"
              stroke="none"
            />
          </g>,
          <g key="megaphone">
            <path d="M61 85L74 131Q77 140 96 132L84 86" fill="#b01535" />
            <path d="M44 50H77Q110 49 148 12V119Q113 85 77 89H44Z" />
            <path d="M44 50H78V89H44Q15 69 44 50Z" fill="#f68ba3" />
            <path d="M48 56V83M56 56V83M64 56V83M88 59L120 49" />
            <ellipse cx="146" cy="65" rx="24" ry="56" fill="#ed829a" />
            <ellipse cx="149" cy="65" rx="16" ry="47" fill="#a51c30" />
            <path d="M134 48Q162 65 134 82Z" fill="#ffc1cf" />
            <path
              d="M174 44L187 31M180 64H195M176 83L189 95M52 13V37M40 25H64"
              stroke="#a51c30"
              strokeWidth="4"
            />
          </g>,
          <g key="camera">
            <path d="M43 48Q7 23 10 60T40 125" fill="none" strokeWidth="5" />
            <rect x="48" y="22" width="26" height="19" rx="4" fill="#ad1432" />
            <path d="M83 36L94 14H137L151 36" />
            <rect
              x="35"
              y="32"
              width="146"
              height="99"
              rx="14"
              fill="#cb526e"
            />
            <rect
              x="31"
              y="29"
              width="146"
              height="95"
              rx="13"
              fill="#ffb2c1"
            />
            <path d="M31 59H177V108H31Z" fill="#ae1233" />
            <rect x="44" y="38" width="27" height="12" rx="3" />
            <circle cx="113" cy="80" r="39" />
            <circle cx="113" cy="80" r="31" fill="#452332" />
            <circle cx="113" cy="80" r="21" fill="#77536c" />
            <circle cx="122" cy="69" r="8" fill="white" stroke="none" />
            <path d="M57 96C22 74 52 60 57 76C65 60 92 74 57 96Z" />
            <path
              d="M172 2Q173 18 190 18Q173 19 172 35Q170 19 154 18Q170 18 172 2Z"
              fill="#ffe586"
            />
          </g>,
        ][index]
      }
    </svg>
  );
}
export function Story() {
  const [active, setActive] = useState(0);
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="aboutSpread">
        <div className="aboutBio">
          <small>01 / About me</small>
          <h2 id="about-heading">
            More than just
            <br />a girl who <em>codes.</em>
          </h2>
          <p>{me.intro}</p>
          <div className="aboutDegree">
            {me.education}
            <br />
            {me.graduation} <span>✦</span> CGPA {me.cgpa}
          </div>
        </div>
        <div className="aboutBoard">
          <h3>Things that make me, me</h3>
          <div
            className="aboutObjects"
            role="group"
            aria-label="Explore my four sides"
          >
            {sides.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-controls="about-detail"
                aria-pressed={active === i}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <ObjectArt index={i} />
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div id="about-detail" role="status" aria-atomic="true">
            <p key={active}>{sides[active][1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
