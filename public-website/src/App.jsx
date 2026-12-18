// function App() {
//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
//       <div className="bg-white p-10 rounded-xl shadow-md text-center">
//         <h1 className="text-3xl font-bold text-blue-600">Public Website</h1>

//         <p className="mt-3 text-gray-600">
//           React + Vite + Tailwind CSS Setup Complete
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;

import axios from "axios";
import { create } from "zustand";

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

function App() {
  const { count, increment } = useStore();

  console.log("Axios available:", typeof axios.get === "function");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600">
        Frontend Setup Complete
      </h1>

      <p className="mt-4">Zustand Count: {count}</p>

      <button
        onClick={increment}
        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
      >
        Increment
      </button>
    </div>
  );
}

export default App;
