import MaxTechLogo from "../MaxTechLogo/MaxTechLogo.jsx";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="app-loader" role="status" aria-label="Loading MAX TECH">
      <MaxTechLogo animated loop className="app-loader-logo" />
    </div>
  );
}
