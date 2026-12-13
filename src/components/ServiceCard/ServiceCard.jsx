import { Link } from "react-router-dom";
import { serviceIcons } from "../../data/serviceIcons.js";
import "./ServiceCard.css";

export default function ServiceCard({ service, index = 0, to, href }) {
  const icon = serviceIcons[service.id];
  const className = `service-card service-card-${(index % 9) + 1}`;

  const body = (
    <>
      <div className="service-card-grad" aria-hidden="true" />
      <div className="service-card-sheen" aria-hidden="true" />
      <div className="service-card-top">
        <span className="service-card-idx">{service.number}</span>
        {icon ? (
          <img
            className="service-card-gif"
            src={icon}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
      <div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a id={service.id} className={className} href={href} data-cursor="card">
        {body}
      </a>
    );
  }

  return (
    <Link className={className} to={to} data-cursor="card">
      {body}
    </Link>
  );
}
