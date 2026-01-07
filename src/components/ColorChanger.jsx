function ColorChanger() {
  const colors = ["#ff6b6b", "#6bcb77", "#4d96ff", "#f7b801"];

  const changeColor = () => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    const newColor = colors[randomIndex];

    document.documentElement.style.setProperty("--btn-color", newColor);
  };

  return (
    <div className="card">
      <h3>Change All Button Colours</h3>
      <button onClick={changeColor}>Change Theme Button Colour</button>
    </div>
  );
}

export default ColorChanger;