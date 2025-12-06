import { useState } from "react";

function App() {
  // Create state: color starts as "olive"
  const [color, setColor] = useState("olive");

  return (
    <div
      className="w-full h-screen duration-200"
      // Apply current color from state
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          {/* When clicked: () => runs, setColor("blue") executes, color becomes "blue", React re-renders */}
          <button
            className="bg-blue-900 rounded-full px-3 py-2 text-white"
            onClick={() => setColor("blue")}
          >
            blue
          </button>

          <button
            className="bg-red-700 rounded-full px-3 py-2 text-white"
            onClick={() => setColor("red")}
          >
            red
          </button>

          <button
            className="bg-green-900 rounded-full px-3 py-2 text-white"
            onClick={() => setColor("green")}
          >
            green
          </button>

          <button
            className="bg-yellow-400 rounded-full px-3 py-2 text-white"
            onClick={() => setColor("yellow")}
          >
            yellow
          </button>
          <button
            className="bg-pink-400 rounded-full px-3 py-2 text-white"
            onClick={() => setColor("pink")}
          >
            pink
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
