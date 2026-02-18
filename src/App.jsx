import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1> Make A List!</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
