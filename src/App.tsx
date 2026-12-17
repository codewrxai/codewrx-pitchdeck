import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import logo from "./assets/cdwrx-logo-spin.png";

const STAGE_W = 1600;
const STAGE_H = 900;

/* ---------- small building blocks ---------- */

function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="kicker">{children}</div>;
}

function Footer({ n, total }: { n: number; total: number }) {
  return (
    <div className="slide-footer">
      <img className="brand-foot" src="/media/logo-wordmark.png" alt="CodeWRX" />
      <span>Confidential · December 2026</span>
      <span>
        {n} / {total}
      </span>
    </div>
  );
}

/* ---------- slides ---------- */

function Cover() {
  return (
    <div className="slide cover">
      <img className="cover-bg cover-bg-desktop" src="/media/game-vector-play.jpg" alt="" />
      <img className="cover-bg cover-bg-mobile" src="/media/cover-mobile.jpg" alt="" loading="lazy" />
      <div className="cover-shade" />
      <div className="cover-body">
        <img className="wordmark" src="/media/logo-wordmark.png" alt="CodeWRX" />
        <p className="cover-tag">Prompt-to-game.</p>
        <p className="cover-sub">
          Anyone can make real 3D multiplayer games that play instantly in a web browser.
        </p>
        <div className="cover-meta">Investor preview · December 2026 · Confidential</div>
      </div>
    </div>
  );
}

function Demo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    setStarted(true);
    ref.current?.play();
  };
  return (
    <div className="slide">
      <Kicker>Demo</Kicker>
      <h2>We rebuilt Mario Kart for the web browser, by prompting</h2>
      <div className="demo-grid">
        <div className="video-frame">
          <video
            ref={ref}
            src="/media/codewrx-demo.mp4"
            poster="/media/still-41.jpg"
            controls={started}
            playsInline
            preload="metadata"
          />
          <a
            className="print-video-link"
            href="https://drive.google.com/file/d/1tub2octh-MGiNzqgS7NMdeP_KYb080k9/view"
            target="_blank"
            rel="noreferrer"
            aria-label="Watch the demo video on Google Drive"
          />
          {!started && (
            <button className="play-overlay" onClick={start} aria-label="Play the Mario Kart demo video">
              <span className="play-circle">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
              <span className="play-label">Watch the demo · 0:50</span>
            </button>
          )}
        </div>
        <div className="demo-notes">
          <div className="stat">
            <b>50+ FPS</b>
            <span>3D physics racing in a PC web browser</span>
          </div>
          <div className="stat">
            <b>Multiplayer</b>
            <span>Share a link, play together. No launcher, no install</span>
          </div>
          <div className="stat">
            <b>Rebuilt from scratch</b>
            <span>No access to the original game's code</span>
          </div>
          <div className="stat">
            <b>3 founders</b>
            <span>Built entirely by the founding team</span>
          </div>
          <p className="invite">
            Live play is invite-only. Ask us to race with you in your browser.
          </p>
        </div>
      </div>
      <p className="fineprint">
        Private technical demonstration, not a product or a commercial release. Mario Kart and its
        characters are trademarks of Nintendo; CodeWRX is not affiliated with Nintendo. The demo is
        not distributed publicly.
      </p>
    </div>
  );
}

function Platform() {
  return (
    <div className="slide">
      <Kicker>The platform</Kicker>
      <h2>Chat on the left. A playable game on the right.</h2>
      <div className="platform-grid">
        <div className="shot-frame">
          <img src="/media/ui-build.jpg" alt="CodeWRX game builder: chat beside a live game preview" />
        </div>
        <ul className="ticks small">
          <li>Describe the game. Agents build it while you watch it run live</li>
          <li>Code, Diff and Preview tabs, so every change is visible and editable</li>
          <li>Starter templates: arcade racing, third-person adventure, first-person explorer, physics playground</li>
          <li>Import a chat, a folder or a Git repo, and keep building</li>
          <li>Media, Share and Deploy built in</li>
        </ul>
      </div>
    </div>
  );
}

function Games() {
  return (
    <div className="slide">
      <Kicker>Made with CodeWRX</Kicker>
      <h2>Original games, built by prompting on the platform</h2>
      <div className="games-grid">
        <figure className="game">
          <div className="pair">
            <img src="/media/game-apex-title.jpg" alt="Apex Sunday title screen" />
            <img src="/media/game-apex-drive.jpg" alt="Apex Sunday gameplay" />
          </div>
          <figcaption>
            <b>Apex Sunday</b>
            <span>1970s-poster-style time-trial racer: drifting, boost, lap timing, menus and garage</span>
          </figcaption>
        </figure>
        <figure className="game">
          <div className="pair">
            <img src="/media/game-vector-title.jpg" alt="Vector Riot title screen" />
            <img src="/media/game-vector-play.jpg" alt="Vector Riot gameplay" />
          </div>
          <figcaption>
            <b>Vector Riot</b>
            <span>Neon top-down twin-stick shooter: 10 waves, ship inertia, dash and shields</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

function Problem() {
  return (
    <div className="slide">
      <Kicker>The problem</Kicker>
      <h2>Making a real game is still out of reach for most people</h2>
      <div className="cols3">
        <div className="card">
          <div className="card-num">01</div>
          <h3>AI game tools give you no control</h3>
          <p>
            Today's prompt tools produce one-shot "AI slop" games. Users can't direct physics,
            levels, systems or UI, so nothing serious gets made.
          </p>
        </div>
        <div className="card">
          <div className="card-num">02</div>
          <h3>Pro engines need pro skills</h3>
          <p>
            Unity and Unreal take years to learn. Shipping to the web also means C# and TypeScript
            expertise, which most designers and creators don't have.
          </p>
        </div>
        <div className="card">
          <div className="card-num">03</div>
          <h3>Web games stay basic</h3>
          <p>
            Browser games are mostly simple 2D. Great 3D games sit behind launchers, downloads and
            app stores, so you can't just send a friend a link.
          </p>
        </div>
      </div>
      <blockquote>
        What developers told us: porting a simple game to the web is easy, but building a serious 3D
        game that runs well in a browser is still too hard, so the web is stuck with basic games.
        <cite>From 25–30 direct conversations with developers</cite>
      </blockquote>
    </div>
  );
}

function WhyNow() {
  const items = [
    {
      big: "100M+",
      head: "Players are already on the web",
      text: "Monthly players on Poki alone, up from 10M in 2020. 62% of web players have bought or downloaded a game they discovered on the web.",
      src: "Poki, State of Web Gaming Report, Jun 2026",
      href: "https://poki.com/blog/state-of-web-gaming-report-2026",
    },
    {
      big: "WebGPU",
      head: "Browsers can now run real 3D",
      text: "Shipping in Chrome, Edge, Firefox and Safari, including iOS 26: desktop-class graphics and compute inside the browser.",
      src: "web.dev (Google), Nov 2025",
      href: "https://web.dev/blog/webgpu-supported-major-browsers",
    },
    {
      big: "$1B+",
      head: "People want to make games, and earn",
      text: "Paid by Roblox to its creators in one year (Mar 2024 – Mar 2025), up 31% year over year.",
      src: "Roblox Economic Impact Report, Sep 2025",
      href: "https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report",
    },
    {
      big: "$500M",
      head: "Non-coders now build with AI",
      text: "Lovable's annualized revenue, with 1M new projects a week from primarily non-technical users. CodeWRX brings that to games.",
      src: "TechCrunch, Jun 2026",
      href: "https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/",
    },
  ];
  return (
    <div className="slide">
      <Kicker>Why now</Kicker>
      <h2>Players, technology and creators are all moving to the web</h2>
      <div className="why-grid">
        {items.map((it) => (
          <div className="why-card" key={it.big}>
            <b className="why-big">{it.big}</b>
            <h3>{it.head}</h3>
            <p>{it.text}</p>
            <a className="src-link" href={it.href} target="_blank" rel="noreferrer">
              {it.src} ↗
            </a>
          </div>
        ))}
      </div>
      <p className="why-foot">
        Developers are following: <b>53% of mobile game developers</b> plan to bring their games to
        the browser in the next 12 months.{" "}
        <a className="src-link" href="https://poki.com/blog/state-of-web-gaming-report-2026" target="_blank" rel="noreferrer">
          Poki, 2026 ↗
        </a>
      </p>
    </div>
  );
}

function Solution() {
  return (
    <div className="slide split">
      <div className="split-text">
        <Kicker>The solution</Kicker>
        <h2>Lovable, but for games</h2>
        <p className="lead">
          CodeWRX is an AI game-making platform. Users prompt, and our agents build the game while
          the user stays in control of every step.
        </p>
        <ul className="ticks">
          <li>Direct 3D physics, levels, systems, animation, UI and particles by prompt</li>
          <li>Outputs clean, editable TypeScript that runs natively in the browser</li>
          <li>Publish and share with a link. Players are in the game in seconds</li>
          <li>Power features for developers and studios, inside their existing stack</li>
          <li>Once a game is on the web, any web tool can plug in. No platform walls</li>
        </ul>
      </div>
      <div className="split-media">
        <img src="/media/ui-home.jpg" alt="CodeWRX home: Build a 3D web game" />
        <img src="/media/ui-code.jpg" alt="CodeWRX code view with the generated TypeScript" />
      </div>
    </div>
  );
}

function Tech() {
  const rows: [string, string, string][] = [
    ["Game logic", "C# compiled to C++ (IL2CPP)", "TypeScript → native JavaScript"],
    ["Runs in browser as", "WebAssembly sandbox", "Native JS engine (V8)"],
    ["Scene format", "Proprietary asset bundles", "Open glTF / GLB + metadata"],
    ["Browser & web APIs", "Needs a JS↔WASM bridge", "Direct, zero-overhead"],
    ["Build & debug", "Slow compile, source maps", "Fast compile, browser DevTools"],
  ];
  return (
    <div className="slide">
      <Kicker>Under the hood</Kicker>
      <h2>Our agents drive the Babylon Toolkit, a Unity-style runtime built for the web</h2>
      <div className="tech-grid">
        <div className="pipeline">
          <div className="step">
            <b>Prompt</b>
            <span>User describes the game or the change</span>
          </div>
          <div className="arrow">→</div>
          <div className="step">
            <b>Agents</b>
            <span>Build scenes, scripts, physics and UI with the Toolkit</span>
          </div>
          <div className="arrow">→</div>
          <div className="step">
            <b>Web game</b>
            <span>glTF scenes + TypeScript on Babylon.js, Havok physics, WebGL2 / WebGPU</span>
          </div>
        </div>
        <table className="compare">
          <thead>
            <tr>
              <th></th>
              <th>Unity WebGL export</th>
              <th className="us">CodeWRX / Babylon Toolkit</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                <td>{r[0]}</td>
                <td>{r[1]}</td>
                <td className="us">{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          Built by the author of the Babylon Toolkit. The result is a tiny runtime, fast startup, and
          games that can use the whole web.
        </p>
      </div>
    </div>
  );
}

function Pivot() {
  return (
    <div className="slide">
      <Kicker>What we learned</Kicker>
      <h2>We followed the feedback to a much bigger market</h2>
      <div className="timeline">
        <div className="tl-item past">
          <div className="tl-when">2025</div>
          <h3>A toolkit for pro developers</h3>
          <p>
            The Babylon Toolkit made sophisticated web games possible, but it is hard to learn. Investor
            feedback: a developer-only market isn't big enough.
          </p>
        </div>
        <div className="tl-item">
          <div className="tl-when">Pivot</div>
          <h3>Agents run the toolkit for you</h3>
          <p>
            We watched Lovable open web apps to non-coders, then built a game-focused interface where
            AI agents do the technical work.
          </p>
        </div>
        <div className="tl-item now">
          <div className="tl-when">Now</div>
          <h3>Anyone who has dreamt of making a game</h3>
          <p>
            Casual creators, students and hobbyists first, with pro features for designers,
            developers and studios. Pricing moved from subscriptions to AI credits.
          </p>
        </div>
      </div>
    </div>
  );
}

function Market() {
  return (
    <div className="slide">
      <Kicker>Market</Kicker>
      <h2>Browser games are growing fast, and creators are the bigger audience</h2>
      <div className="market-grid">
        <div className="big-stat">
          <b>$15–18.5B</b>
          <span>Browser game market, 2023</span>
          <a className="src-link" href="https://datahorizzonresearch.com/browser-game-market-40248" target="_blank" rel="noreferrer">
            DataHorizzon Research ($18.5B) ↗
          </a>
          <a className="src-link" href="https://www.statista.com/statistics/1450730/value-browser-games-market-global/" target="_blank" rel="noreferrer">
            Statista / Inkwood Research ($15.0B) ↗
          </a>
        </div>
        <div className="big-stat accent">
          <b>$45.2B</b>
          <span>Projected by 2033 · 9.3% CAGR (2025–2033)</span>
          <a className="src-link" href="https://datahorizzonresearch.com/browser-game-market-40248" target="_blank" rel="noreferrer">
            DataHorizzon Research, Browser Game Market Report, Jan 2025 ↗
          </a>
          <a className="src-link" href="https://www.statista.com/statistics/1450730/value-browser-games-market-global/" target="_blank" rel="noreferrer">
            Statista / Inkwood: $22.3B by 2028 (lower estimate) ↗
          </a>
        </div>
        <div className="card wide">
          <h3>Who we serve</h3>
          <div className="segments">
            <div>
              <b>Casual creators & hobbyists</b>
              <span>Primary focus: the largest group, never served by pro engines</span>
            </div>
            <div>
              <b>Students & educators</b>
              <span>Learn game making by building, not by studying an engine</span>
            </div>
            <div>
              <b>Designers, developers, studios</b>
              <span>Pro features that speed up real production work</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Model() {
  return (
    <div className="slide">
      <Kicker>Business model</Kicker>
      <h2>Users buy AI credits. Every credit is priced from our real cost.</h2>
      <div className="model-grid">
        <div className="formula card">
          <div className="formula-line">
            credits charged = <em>round_up</em>( provider cost ÷ $0.01 × 4.0 )
          </div>
          <div className="formula-stats">
            <div>
              <b>$0.01</b>
              <span>Starter price per credit</span>
            </div>
            <div>
              <b>$0.0025</b>
              <span>Provider cost each credit covers</span>
            </div>
            <div>
              <b>4×</b>
              <span>Markup on every AI turn and media render</span>
            </div>
            <div>
              <b>75%</b>
              <span>Gross margin as priced</span>
            </div>
          </div>
        </div>
        <div className="revenue">
          <div className="rev">
            <span className="tag">Now</span>
            <b>AI credits</b>
            <p>Consumption pricing, like Lovable. Bought wholesale, sold with a markup.</p>
          </div>
          <div className="rev">
            <span className="tag">Next</span>
            <b>Publishing & hosting</b>
            <p>Monthly fee to publish and host games on CodeWRX: recurring revenue.</p>
          </div>
          <div className="rev">
            <span className="tag">Next</span>
            <b>Payments & partners</b>
            <p>In-game payments with processor partners, plus a share of fees for customers we bring.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Trials() {
  return (
    <div className="slide">
      <Kicker>Converting users</Kicker>
      <h2>A great first game is what turns a trial into a paying user</h2>
      <div className="cols3">
        <div className="big-stat">
          <b>$2.50–3.50</b>
          <span>Projected AI cost to take one user through a trial</span>
        </div>
        <div className="big-stat">
          <b>Sonnet-class</b>
          <span>Top-tier models during trials. Anything less risks the first impression</span>
        </div>
        <div className="big-stat accent">
          <b>~285–400</b>
          <span>Trial users funded by every $1,000</span>
        </div>
      </div>
      <p className="lead center">
        Trials are a customer-acquisition cost we control. Funding them well is the core use of this
        round.
      </p>
    </div>
  );
}

function Traction() {
  return (
    <div className="slide">
      <Kicker>Traction</Kicker>
      <h2>Early proof, and a community already in place</h2>
      <div className="traction-grid">
        <div className="big-stat accent">
          <b>$30K</b>
          <span>Raised from two angel investors</span>
        </div>
        <div className="big-stat">
          <b>600</b>
          <span>Developers in our latest game jam, Game Gauntlet SIM Jam</span>
        </div>
        <div className="big-stat">
          <b>160</b>
          <span>Games produced in that jam</span>
        </div>
        <div className="big-stat">
          <b>1,400+</b>
          <span>Babylon Toolkit downloads, VS Code Marketplace</span>
        </div>
        <div className="card span2">
          <h3>Partners & pipeline</h3>
          <ul className="ticks">
            <li>
              <b>Tyger</b>: game music licensing, our first platform partnership
            </li>
            <li>Pursuing in-game payments partners for published games</li>
            <li>SIM Jam winner being funded by CAA's Frame1Games and published by Cosmic Forces</li>
            <li>First investor conversations on the redesigned product: very positive on the demo</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function GTM() {
  return (
    <div className="slide">
      <Kicker>Go-to-market</Kicker>
      <h2>We already run the community our users come from</h2>
      <div className="cols3">
        <div className="card">
          <h3>Game Gauntlet jams</h3>
          <p>
            Recurring game jams with hundreds of developers, sponsors and creator partners. Each jam
            puts CodeWRX in front of motivated makers.
          </p>
        </div>
        <div className="card">
          <h3>Cosmic Forces publishing</h3>
          <p>
            Shipping games since 2015, including licensed Goosebumps titles with Sony across Switch,
            PlayStation, Xbox, PC, mobile and VR. A path to market for the best CodeWRX games.
          </p>
        </div>
        <div className="card">
          <h3>Play it to believe it</h3>
          <p>
            Hands-on, link-shared multiplayer demos turn viewers into players and players into
            creators. Every published game is a shareable ad for the platform.
          </p>
        </div>
      </div>
    </div>
  );
}

function Team() {
  const people = [
    {
      name: "Ziad Seirafi",
      role: "Founder & CEO",
      lines: [
        "Founded Cosmic Forces (2015): Goosebumps games with Sony on all major platforms",
        "VFX on Oscar-nominated and winning teams: The Golden Compass, Alice in Wonderland, Pirates of the Caribbean",
        "Founder of Game Gauntlet, the game jam and indie community",
      ],
    },
    {
      name: "Mackey Kinard",
      role: "Co-founder & Lead Engineer",
      lines: [
        "Author of the Babylon Toolkit extension for Babylon.js",
        "The engine expertise behind CodeWRX's web runtime",
        "Senior developer at Cosmic Forces",
      ],
    },
    {
      name: "Habib Abi-Rached",
      role: "Co-founder & CTO",
      lines: [
        "Ph.D. in Computer Engineering & Science: stereo-vision navigation in 3D worlds",
        "Machine learning, computer vision and 3D graphics at GE Research & Development",
        "Led the team behind GE's digital twin technology. Also NASA and Ford",
      ],
    },
  ];
  return (
    <div className="slide">
      <Kicker>Team</Kicker>
      <h2>Three founders: games, AI research and web-engine expertise</h2>
      <div className="team-grid">
        {people.map((p) => (
          <div className="card person" key={p.name}>
            <div className="avatar">{p.name.split(" ").map((s) => s[0]).join("")}</div>
            <h3>{p.name}</h3>
            <div className="role">{p.role}</div>
            <ul>
              {p.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Ask() {
  return (
    <div className="slide">
      <Kicker>The ask</Kicker>
      <h2>Raising a $250K SAFE to fund trials and new features</h2>
      <div className="ask-grid">
        <div className="ask-hero">
          <b>$250K</b>
          <span>SAFE · joins $30K already committed by two angels</span>
        </div>
        <div className="card">
          <h3>Use of funds</h3>
          <ul className="ticks">
            <li>Trial credits: AI inference on Sonnet-class models, so first games are great</li>
            <li>Promotion to reach casual creators, students and hobbyists</li>
            <li>Beta platform development</li>
            <li>Admin and operations</li>
          </ul>
          <h3 className="mt">What it unlocks</h3>
          <ul className="ticks">
            <li>Go to market and sign up our first paid users</li>
            <li>Open trials and measure trial-to-paid conversion</li>
            <li>Launch publishing and hosting for creators' games</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Close() {
  return (
    <div className="slide cover close">
      <img className="cover-bg cover-bg-desktop" src="/media/game-apex-drive.jpg" alt="" />
      <div className="cover-shade" />
      <div className="cover-body">
        <video
          className="spinner"
          src="/media/cdwrx-spinner.mp4"
          poster="/media/cdwrx-spinner-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <img className="spinner-print" src="/media/cdwrx-spinner-print.png" alt="" aria-hidden="true" />
        <h1 className="close-title">Let's race.</h1>
        <p className="cover-sub">
          Join us for a live multiplayer session in your browser. Then we'll show you how it was
          built.
        </p>
        <div className="contact">
          <div>
            <span>Ziad Seirafi, Founder & CEO</span>
          </div>
          <div>
            <a href="mailto:codewrxai@gmail.com">codewrxai@gmail.com</a>
            <span className="dot">·</span>
            <a href="https://www.codewrx.games/" target="_blank" rel="noreferrer">
              codewrx.games
            </a>
          </div>
        </div>
        <figure className="close-shot">
          <img src="/media/game-apex-drive.jpg" alt="Apex Sunday gameplay: lap timer, drift score, speedometer and gate counter" loading="lazy" />
          <figcaption>Apex Sunday · built by prompting on CodeWRX</figcaption>
        </figure>
        <div className="cover-meta">Confidential · Please do not forward</div>
      </div>
    </div>
  );
}

const SLIDES = [
  { id: "cover", C: Cover, footer: false },
  { id: "demo", C: Demo, footer: true },
  { id: "platform", C: Platform, footer: true },
  { id: "games", C: Games, footer: true },
  { id: "problem", C: Problem, footer: true },
  { id: "why-now", C: WhyNow, footer: true },
  { id: "solution", C: Solution, footer: true },
  { id: "tech", C: Tech, footer: true },
  { id: "pivot", C: Pivot, footer: true },
  { id: "market", C: Market, footer: true },
  { id: "model", C: Model, footer: true },
  { id: "trials", C: Trials, footer: true },
  { id: "traction", C: Traction, footer: true },
  { id: "gtm", C: GTM, footer: true },
  { id: "team", C: Team, footer: true },
  { id: "ask", C: Ask, footer: true },
  { id: "close", C: Close, footer: false },
];

/* ---------- deck shell ---------- */

const MOBILE_QUERY = "(max-width: 820px), (max-width: 1024px) and (orientation: portrait)";

function useIsMobile() {
  const get = () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
  const [mobile, setMobile] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const on = () => setMobile(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return mobile;
}

/* phones: every slide stacked in one scrolling page, reflowed for a narrow screen */
function MobileDeck() {
  const total = SLIDES.length;
  return (
    <div className="mobile-deck">
      {SLIDES.map(({ id, C, footer }, idx) => (
        <section key={id} id={`m-${idx + 1}`} className={`m-slide m-${id}`}>
          <C />
          {footer && <Footer n={idx + 1} total={total} />}
        </section>
      ))}
    </div>
  );
}

function useScale(ref: React.RefObject<HTMLDivElement>, key: unknown) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / STAGE_W, r.height / STAGE_H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, key]);
  return scale;
}

function initialSlide() {
  const n = parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0;
}

export default function App() {
  const [i, setI] = useState(initialSlide);
  const isMobile = useIsMobile();
  const viewport = useRef<HTMLDivElement>(null);
  const scale = useScale(viewport, isMobile);
  const total = SLIDES.length;

  const go = useCallback(
    (n: number) => setI(Math.max(0, Math.min(total - 1, n))),
    [total]
  );

  useEffect(() => {
    if (isMobile) return;
    history.replaceState(null, "", `#${i + 1}`);
    // pause the demo video when leaving a slide; keep the decorative spinner looping
    document
      .querySelectorAll<HTMLVideoElement>(".screen video:not(.spinner)")
      .forEach((v) => v.pause());
    document.querySelectorAll<HTMLVideoElement>(".screen.active video.spinner").forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [i, isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "VIDEO" && e.key === " ") return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(i + 1);
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(i - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, total, isMobile]);

  // swipe on touch devices
  const touchX = useRef<number | null>(null);

  if (isMobile) return <MobileDeck />;

  return (
    <div className="deck">
      <div
        className="viewport"
        ref={viewport}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div
          className="stage"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          {SLIDES.map(({ id, C, footer }, idx) => (
            <div key={id} className={`screen ${idx === i ? "active" : ""}`} aria-hidden={idx !== i}>
              <C />
              {footer && <Footer n={idx + 1} total={total} />}
            </div>
          ))}
        </div>
      </div>

      <nav className="controls" aria-label="Slide navigation">
        <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide">
          ‹
        </button>
        <div className="dots">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              className={idx === i ? "on" : ""}
              onClick={() => go(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <span className="count">
          {i + 1} / {total}
        </span>
        <button onClick={() => go(i + 1)} disabled={i === total - 1} aria-label="Next slide">
          ›
        </button>
      </nav>

      {/* print / PDF: every slide on its own page */}
      <div className="print-only">
        {SLIDES.map(({ id, C, footer }, idx) => (
          <div key={id} className="print-page">
            <div className="print-stage">
              <C />
              {footer && <Footer n={idx + 1} total={total} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
