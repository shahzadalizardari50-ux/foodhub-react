import { useState, useEffect } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Count is now: ${count}`);
  }, [count]);

  function increase() {
    setCount(prev => prev + 1);
  }

  function decrease() {
    setCount(prev => prev - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="text-center p-8">

      <h1 className="text-4xl font-bold">
        {count}
      </h1>

      <div className="flex justify-center gap-3 mt-4">

        <button
          onClick={increase}
          className="bg-green-500 text-white px-6 py-2 rounded-lg"
        >
          Increase
        </button>

        <button
          onClick={decrease}
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg"
        >
          Reset
        </button>

      </div>

    </div>
  );
}

export default Counter;