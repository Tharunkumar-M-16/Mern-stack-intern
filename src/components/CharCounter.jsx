import { useState } from "react";

export default function CharCounter() {
  const [text, setText] = useState("");

  return (
    <div className="card">
       <h3 className="card-title">Character Counter</h3>
      <hr className="divider" />

      <textarea onChange={(e) => setText(e.target.value)} />
      <p>Characters: {text.length}</p>
    </div>
  );
}
