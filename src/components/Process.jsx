const steps = [
  ["01","Discover","We understand your goals, audience and requirements before any building starts."],
  ["02","Design","We map the structure and design the experience around what your users need."],
  ["03","Build","We develop, test and refine the solution with modern, reliable technology."],
  ["04","Support","We help you launch confidently and stay available for ongoing improvements."],
];
export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <p className="eyebrow">How We Work</p>
        <h2>A clear process from brief to launch.</h2>
        <p className="lead">No guesswork. Every project follows the same transparent path.</p>
        <div className="process">
          {steps.map(([num, title, desc]) => (
            <div className="step" key={num}>
              <div className="step-num">{num}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
