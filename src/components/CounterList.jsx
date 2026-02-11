import { useSelector } from "react-redux";
import CounterItem from "./CounterItem";

export default function CounterList() {
  const counters = useSelector((state) => state.counters);

  return (
    <div className="counter-list">
      {counters.map((counter) => (
        <div key={counter.id} className="counter-item-wrapper">
          <CounterItem counter={counter} />
        </div>
      ))}
    </div>
  );
}
