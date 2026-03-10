import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../Features/Counter/counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);

  const disptach = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Counter APP</h1>
      <h2>{count}</h2>

      <button onClick={() => disptach(increment())}>Increase</button>
      <button onClick={() => disptach(decrement())}>Decrease</button>
      <button onClick={() => disptach(reset())}>Reset</button>
    </div>
  );
}

export default Counter;
