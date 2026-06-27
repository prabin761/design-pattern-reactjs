import React, { useRef, useState } from "react";

function CounterWithRef() {
  const countRef = useRef(0); //persists between renders
  const [renderCount, setRenderCount] = useState(0); //for forcing re-renders

  const increment = () => {
    countRef.current = countRef.current + 1; //updating ref
    console.log("ref count", countRef.current);
  };
  return (
    <div className="flex justify-around w-full">
      <div>
        <h2 className="text-3xl">ref count {countRef.current} </h2>
        <button className="bg-purple-600 text-white p-1 rounded" onClick={increment}>increment ref count</button>
      </div>

      <div>
        <h2 className="text-2xl">Rerender count: {renderCount} </h2>
        <button
            className="bg-gray-800 text-white p-1 rounded"
            onClick={() => setRenderCount(renderCount + 1)}
        >
            Force Re-render
        </button>
      </div>
    </div>
  );
}

export default CounterWithRef;
