import SolutionsHero from "./sections/SolutionsHero/SolutionsHero.jsx";
import SolutionsList from "./sections/SolutionsList/SolutionsList.jsx";
import "./Solutions.css";

export default function Solutions() {
  return (
    <div className="solutions-page">
      <SolutionsHero />
      <SolutionsList />
    </div>
  );
}
