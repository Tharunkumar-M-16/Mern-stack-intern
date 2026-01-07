import Counter from "../components/Counter";
import Todo from "../components/Todo";
import ThemeToggle from "../components/ThemeToggle";
import CharCounter from "../components/CharCounter";
import Login from "../components/Login";
import ClickTracker from "../components/ClickTracker";
import ColorChanger from "../components/ColorChanger";
import TextDisplay from "../components/TextDisplay";
import ToggleText from "../components/ToggleText";



export default function Dashboard() {
  return (
    <div className="dashboard">
      <ThemeToggle />
      <h1>Productivity Dashboard</h1>

      <div className="grid">
        <Counter />
        <Todo />
        <CharCounter />
        <ClickTracker />
        <ColorChanger />
        <Login />
        <TextDisplay />
        
        <ToggleText />
      </div>
    </div>
  );
}
