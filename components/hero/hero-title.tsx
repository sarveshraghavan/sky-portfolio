export function HeroTitle() {
  return (
    <div className="hero-title-layers">
      <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
        <span className="hero-name" aria-hidden="true">
          {[..."SARVESH"].map((letter, index) => <span className="hero-letter" key={`${letter}-${index}`}>{letter}</span>)}
        </span>
        <span className="sr-only">Sarvesh Raghavan</span>
      </h1>
    </div>
  );
}
