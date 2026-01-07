import { useState } from "react";

function ToggleText() {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
         <h3 className="card-title">Toggle Text</h3>
            <hr className="divider" />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Text" : "Show Text"}
      </button>

      {show && <p>Hidden Message</p>}
    </div>
  );
}

export default ToggleText;
