import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCounter } from "../countersSlice";

export default function AddCounterForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [step, setStep] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (step <= 0) return;

    dispatch(addCounter({ name, step }));
    setName("");
    setStep(1);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-field">
        <input
          id="counterName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="counterName" className={name ? "active" : ""}>
          Counter Name
        </label>
      </div>

      <div className="input-field">
        <input
          id="counterStep"
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <label htmlFor="counterStep" className={step ? "active" : ""}>
          Step Value
        </label>
      </div>

      <button className="btn waves-effect waves-light" type="submit">
        Add Counter
      </button>
    </form>
  );
}
