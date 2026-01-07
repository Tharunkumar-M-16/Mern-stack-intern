import { useState } from "react";

export default function ClickTracker() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="card">
       <h3 className="card-title">Click Tracker</h3>
       <hr className="divider" />

      <p>Total Clicks: {clicks}</p>
      <button onClick={() => setClicks(clicks + 1)}>
        Click me
      </button>
    </div>
  );
}
