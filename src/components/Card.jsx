import "../components/Card.css";
import { useState } from "react";

function Card({ cardName, children }) {
  const [open, setOpen] = useState(true);

  function toggle() {
    setOpen((prev) => !prev);
  }

  return (
    <div className={`card ${cardName}`}>
      <div className="card-header" onClick={toggle}>
        <h4>{cardName}</h4>
        <span className={open ? "open" : ""}>▾</span>
      </div>
      <div className={`card-content ${open ? "open" : ""}`}>{children}</div>
    </div>
  );
}

export default Card;
