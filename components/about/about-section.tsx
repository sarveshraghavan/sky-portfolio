import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "Built for the" }, { text: "long ", accent: "innings." }]} />
        <div className="about-story">
          <AboutStatement text="I’m Sarvesh, an AI engineer working across LLM applications and backend systems. A demo wins the first over; reliability wins the match. I build the retrieval, guardrails and evals that keep models steady under pressure, so teams can trust AI with real work." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
        <ul className="about-proof" aria-label="Highlights">
          <li>3 clients signed</li>
          <li>94% fraud model accuracy</li>
          <li>7 months in production AI</li>
        </ul>
      </div>
    </section>
  );
}
