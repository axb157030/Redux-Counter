import { useDispatch } from "react-redux";
import {
  increment,
  decrement,
  removeCounter,
  boostCounter,
  updateStep,
} from "../countersSlice";
import { useState } from "react";

export default function CounterItem({ counter }) {
  const dispatch = useDispatch();
  const [newStep, setNewStep] = useState(counter.step);

  return (
    <div className="card">
      <div className="card-content">
        <span className="card-title">{counter.name}</span>
        <p>Value: {counter.value}</p>

        <div className="input-field">
          <input
            type="number"
            value={newStep}
            onChange={(e) => setNewStep(Number(e.target.value))}
          />
          <label className="active">Step</label>
        </div>

        <div className="btn-group">
          <button
            className="btn"
            onClick={() => dispatch(decrement(counter.id))}
          >
            -
          </button>

          <button
            className="btn"
            onClick={() => dispatch(increment(counter.id))}
          >
            +
          </button>

          <button
            className="btn teal"
            onClick={() => dispatch(boostCounter(counter.id))}
          >
            Boost
          </button>

          <button
            className="btn blue"
            onClick={() =>
              dispatch(updateStep({ id: counter.id, step: newStep }))
            }
          >
            Update Step
          </button>

          <button
            className="btn red"
            onClick={() => dispatch(removeCounter(counter.id))}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
