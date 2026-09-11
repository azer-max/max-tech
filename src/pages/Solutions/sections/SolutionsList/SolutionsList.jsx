import Button from "../../../../components/Button/Button.jsx";
import "./SolutionsList.css";

const solutions = [
  {
    title: "Launch",
    text: "Brand, domain, website and the first product surface your company needs to go to market.",
  },
  {
    title: "Operate",
    text: "Internal systems, automation and infrastructure that keep the business moving cleanly.",
  },
  {
    title: "Scale",
    text: "AI, cloud and custom software that expand capacity without losing control.",
  },
];

export default function SolutionsList() {
  return (
    <section className="solutions-list">
      <div className="page-container">
        {solutions.map((item) => (
          <article key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
        <Button to="/contact">Start a Project →</Button>
      </div>
    </section>
  );
}
