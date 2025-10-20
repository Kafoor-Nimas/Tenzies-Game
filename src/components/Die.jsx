import React from "react";

const Die = ({ value, isHeld, hold }) => {
  return (
    <div className="dies">
      <button
        style={{ backgroundColor: isHeld ? "#59E391" : "white" }}
        onClick={hold}
        aria-pressed={`${hold}`}
        aria-label={`Die with value ${value}, ${isHeld ? "held" : "not held"}`}
      >
        {value}
      </button>
    </div>
  );
};

export default Die;
