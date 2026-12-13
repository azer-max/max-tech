import { useSearchParams } from "react-router-dom";
import RegisterHero from "./sections/RegisterHero/RegisterHero.jsx";
import RegisterForm from "./sections/RegisterForm/RegisterForm.jsx";
import "./DomainRegister.css";

export default function DomainRegister() {
  const [params] = useSearchParams();
  const domain = params.get("domain") || "";

  return (
    <div className="domain-register-page">
      <RegisterHero domain={domain} />
      <RegisterForm domain={domain} />
    </div>
  );
}
