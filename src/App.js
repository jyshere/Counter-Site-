import { useState } from "react";
import "./App.css";

function App() {
  
  const[count,setnumber]=useState(0);
  function incHandler()
  {
    setnumber(count+1);
  }

  function decHandler()
  {
    setnumber(count-1); 
  }
  function resetHandler()
  {
    setnumber(0); 
  }
  return (
    <dvi className="w-[100vw] h-[100vh] flex justify-center items-center bg-[white] flex-col gap-10">
      <h1 className="text-[black] font-[medium] text-2xl ">Increment & Decrement</h1>
      <div className="bg-[grey] flex justify-center gap-12 py-3 rounded-sm text-25px text-black">
        <button onClick={incHandler} value={count} className="border-r-2 text-center w-20 border-[white] text-5xl">+</button>
        <div className="font-bold gap-12 text-5xl">{count}</div>
        <button onClick={decHandler} value={count} className="border-l-2 text-center w-20 border-[white] text-5xl">-</button>
      </div>
      <div>
        <button onClick={resetHandler} value={count} className="border-2 border-[black] text-center w-20 ">Reset </button>
      </div>
    </dvi>
  );
}

export default App;
