import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increasedby1,
  increasedby10,
  decreasedby1,
  decreasedby10,
} from "../app/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Counter Value = {count}</h1>
      <button onClick={()=>dispatch(increasedby1())}>increasedby1</button>
      <button onClick={()=>dispatch(increasedby10())}>increasedby10</button>
      <button onClick={()=>dispatch(decreasedby1())}>decreasedby1</button>
      <button onClick={()=>dispatch(decreasedby10())}>decreasedby10</button>
    </div>
  );
};

export default Counter;
