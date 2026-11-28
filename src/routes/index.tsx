import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Code2,
  Film,
  FileText,
  Layers3,
  Play,
  WandSparkles,
} from "lucide-react";
import TopoField from "@/components/ui/topo-field";
import { ShinyButton } from "@/components/ui/shiny-button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Claude Motion Toolkit | SSB Labs" },
      {
        name: "description",
        content:
          "A practical guide to creating videos and motion graphics with Claude Code, Remotion, reusable Skills and prompts.",
      },
      { property: "og:title", content: "The Claude Motion Toolkit | SSB Labs" },
      {
        property: "og:description",
        content: "Turn ideas into motion with Claude Code.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const checkoutUrl = import.meta.env['VITE_CHECKOUT_URL'] || "#pricing";

const contents = [
  {
    icon: Code2,
    number: "01",
    title: "Set up your creative workflow",
    description:
      "Get started with Claude Code and understand the tools behind the video creation process.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Build with Skills and prompts",
    description:
      "Learn how to use creative Skills and structured prompts to turn an idea into a clear visual direction.",
  },
  {
    icon: Film,
    number: "03",
    title: "Create motion with Remotion",
    description:
      "Explore practical workflows for 2D and 3D-inspired motion graphics, animated typography and visual sequences.",
  },
  {
    icon: WandSparkles,
    number: "04",
    title: "Polish, render and export",
    description:
      "Bring the pieces together with audio, narration, rendering and export guidance, plus troubleshooting tips.",
  },
];

const included = [
  "A practical 25–40 page PDF guide",
  "Example project files to learn from",
  "Reusable Claude Skills",
  "Copy-and-adapt prompt library",
];

function Index() {
  return (
    <main className="ssb-page">
      <TopoField className="ssb-page__background" />
      <div className="ssb-page__ambient" />

      <header className="ssb-nav">
        <a href="#top" className="ssb-brand" aria-label="SSB Labs home">
          <span className="ssb-brand__mark">S<span>.</span></span>
          <span className="ssb-brand__name">SSB <b>LABS</b></span>
        </a>
        <nav className="ssb-nav__links" aria-label="Main navigation">
          <a href="#inside">What's inside</a>
          <a href="#workflow">The workflow</a>
          <a href="#pricing">Get the toolkit</a>
        </nav>
        <a className="ssb-nav__cta" href="#pricing">
          Explore the guide <ArrowRight size={14} />
        </a>
      </header>

      <section id="top" className="ssb-hero ssb-container">
        <div className="ssb-hero__copy">
          <div className="ssb-eyebrow"><span /> A CREATOR'S GUIDE BY SSB LABS</div>
          <h1>Turn ideas<br />into <em>motion.</em></h1>
          <p className="ssb-hero__lead">
            Learn how to create videos and motion graphics with <strong>Claude Code</strong> —
            from your first setup to polished visual sequences.
          </p>
          <div className="ssb-hero__actions">
            <ShinyButton href="#pricing">Get The Claude Motion Toolkit</ShinyButton>
            <a className="ssb-text-link" href="#inside">Discover what's included <ArrowRight size={15} /></a>
          </div>
          <div className="ssb-hero__notes">
            <span><Check size={14} /> Practical, step-by-step guide</span>
            <span><Check size={14} /> Made for curious creators</span>
          </div>
        </div>

        <div className="ssb-hero__visual" aria-label="The Claude Motion Toolkit digital guide preview">
          <div className="ssb-orbit ssb-orbit--one" />
          <div className="ssb-orbit ssb-orbit--two" />
          <div className="ssb-product-card">
            <div className="ssb-product-card__top">
              <span>SSB / FIELD GUIDE 001</span>
              <span className="ssb-product-card__dot" />
            </div>
            <div className="ssb-product-card__art">
              <div className="ssb-product-card__ring ssb-product-card__ring--a" />
              <div className="ssb-product-card__ring ssb-product-card__ring--b" />
              <div className="ssb-product-card__cross">+</div>
              <div className="ssb-product-card__art-label">IDEAS<br /><b>IN MOTION</b></div>
              <div className="ssb-product-card__code">01 / 04<br />FRAME_001</div>
            </div>
            <div className="ssb-product-card__bottom">
              <div>
                <span className="ssb-product-card__kicker">THE CREATOR'S GUIDE</span>
                <h2>Claude<br /><i>Motion Toolkit</i></h2>
              </div>
              <span className="ssb-product-card__index">SSB<br />LABS</span>
            </div>
          </div>
          <div className="ssb-float-tag ssb-float-tag--top"><span className="ssb-live-dot" /> CLAUDE CODE</div>
          <div className="ssb-float-tag ssb-float-tag--bottom"><Play size={12} fill="currentColor" /> FROM PROMPT TO MOTION</div>
        </div>
      </section>

      <div className="ssb-marquee" aria-hidden="true">
        <div className="ssb-marquee__track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span key={index}>CLAUDE CODE <b>✳</b> REMOTION <b>✳</b> MOTION GRAPHICS <b>✳</b> CREATIVE WORKFLOWS <b>✳</b> VISUAL STORYTELLING <b>✳</b></span>
          ))}
        </div>
      </div>

      <section id="workflow" className="ssb-section ssb-container">
        <div className="ssb-section__intro">
          <span className="ssb-section__label">01 — THE IDEA</span>
          <h2>Make the leap from<br /><span>prompting to producing.</span></h2>
          <p>
            Claude Code can be part of a powerful creative workflow. This toolkit helps you
            understand the process, use the right building blocks and bring your visual ideas to life.
          </p>
        </div>
        <div className="ssb-workflow">
          <div className="ssb-workflow__step">
            <span>01</span><div><b>YOUR IDEA</b><small>A concept worth creating</small></div>
          </div>
          <div className="ssb-workflow__connector" />
          <div className="ssb-workflow__step ssb-workflow__step--active">
            <span>02</span><div><b>CLAUDE CODE</b><small>Prompts, Skills & direction</small></div>
          </div>
          <div className="ssb-workflow__connector" />
          <div className="ssb-workflow__step">
            <span>03</span><div><b>REMOTION</b><small>Build the visual sequence</small></div>
          </div>
          <div className="ssb-workflow__connector" />
          <div className="ssb-workflow__step">
            <span>04</span><div><b>YOUR VIDEO</b><small>Render, refine, share</small></div>
          </div>
        </div>
      </section>

      <section id="inside" className="ssb-section ssb-section--border">
        <div className="ssb-container">
          <div className="ssb-section__heading">
            <div><span className="ssb-section__label">02 — WHAT'S INSIDE</span><h2>A clearer path to<br /><span>creative output.</span></h2></div>
            <p>Less guesswork. More making. Follow a structured path from setup to your finished render.</p>
          </div>
          <div className="ssb-feature-grid">
            {contents.map((item) => {
              const Icon = item.icon;
              return (
                <article className="ssb-feature" key={item.number}>
                  <div className="ssb-feature__top"><span>{item.number}</span><Icon size={20} strokeWidth={1.5} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="ssb-feature__line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ssb-section ssb-container ssb-included">
        <div className="ssb-included__visual">
          <div className="ssb-file-stack">
            <div className="ssb-file ssb-file--back"><span>SSB / RESOURCE</span><b>SKILLS<br />LIBRARY</b><small>Reusable creative tools</small></div>
            <div className="ssb-file ssb-file--front"><span><FileText size={14} /> DIGITAL GUIDE</span><b>THE CLAUDE<br /><i>MOTION TOOLKIT</i></b><small>Learn. Build. Create.</small><div className="ssb-file__stamp">SSB<br />001</div></div>
          </div>
        </div>
        <div className="ssb-included__copy">
          <span className="ssb-section__label">03 — YOUR TOOLKIT</span>
          <h2>Everything you need<br />to <span>get creating.</span></h2>
          <p>One practical resource, built to help you learn the workflow and start experimenting with your own ideas.</p>
          <ul>{included.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
          <a href="#pricing" className="ssb-inline-link">See the toolkit <ArrowRight size={15} /></a>
        </div>
      </section>

      <section id="pricing" className="ssb-pricing ssb-container">
        <div className="ssb-pricing__card">
          <div className="ssb-pricing__glow" />
          <div className="ssb-pricing__content">
            <span className="ssb-section__label">04 — START CREATING</span>
            <h2>Your next creative<br /><span>workflow starts here.</span></h2>
            <p>Get The Claude Motion Toolkit and start exploring what's possible with Claude Code and Remotion.</p>
            <div className="ssb-price"><span>€</span>9.90 <small>one-time purchase</small></div>
            <ShinyButton href={checkoutUrl} className="ssb-pricing__button">Get instant access</ShinyButton>
            <div className="ssb-pricing__secure"><Check size={13} /> Digital guide & resources</div>
          </div>
          <div className="ssb-pricing__side">
            <div className="ssb-pricing__side-mark">SSB<span>.</span></div>
            <div className="ssb-pricing__side-bottom"><span>THE CLAUDE MOTION TOOLKIT</span><b>IDEAS<br />IN MOTION.</b><small>SIMPLE SYSTEMS BUILDER</small></div>
          </div>
        </div>
      </section>

      <footer className="ssb-footer ssb-container">
        <a href="#top" className="ssb-brand"><span className="ssb-brand__mark">S<span>.</span></span><span className="ssb-brand__name">SSB <b>LABS</b></span></a>
        <span>Simple Systems Builder</span>
        <span>© {new Date().getFullYear()} SSB Labs</span>
      </footer>
    </main>
  );
}
