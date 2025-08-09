import React, { useState } from "react";
import "./App.css";

function TasbeehCounter() {
  const [count, setCount] = useState(0);
  const [color, setColor] =useState("black")
  const increment = () => 
    {
      setCount(count + 1); 
      setColor("green")
    }
  const decrement = () => {
    if (count > 0){
      setCount(count - 1);
      setColor("red")
    } 
  };
  const reset = () => 
    {
      setCount(0);
      setColor("black")
    }
    const add5 =()=>
    {
      setCount(count+5);
      setColor("green")
    }
    const less5 =()=>
      {
        if(count >= 1)
        {
          setCount(prev =>
            Math.max(prev -5  ,0));
            setColor("red")
        }
      }
  return (
    <div className="tasbeeh-container">
      <div className="tasbeeh-box">
        <img
          src="steptodown.com842567-fotor-bg-remover-20250807133621.png"
          alt="Tasbeeh Icon"
          className="tasbeeh-image"
        />
        <h1 className="tasbeeh-title">Tasbeeh Counter</h1>
        <div className="tasbeeh-display " style={{color:color}}>{count}</div>

        <div className="tasbeeh-buttons">
          <button className="tasbeeh-btn increment" onClick={increment}>
            +
          </button>
          <button className="tasbeeh-btn decrement" onClick={decrement}>
            -
          </button>
          <button className="tasbeeh-btn reset" onClick={reset}>
            Reset
          </button>
          <button className="tasbeeh-btn increment" onClick={add5}>
            +5
          </button>
        
        <button className="tasbeeh-btn decrement" onClick={less5}>
            -5
          </button>
          </div>
        <p className="tasbeeh-footer">SubhanAllah • Alhamdulillah • Allahu Akbar</p>
      </div>
    </div>
  );
}

export default TasbeehCounter;
