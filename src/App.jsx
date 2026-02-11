import "./App.css";
import AddCounterForm from "./components/AddCounterForm";
import CounterList from "./components/CounterList";

function App() {
  return (
    <div className="container">
      <h1>Counter</h1>
      <AddCounterForm />
      <CounterList />
    </div>
  );
}

export default App;
