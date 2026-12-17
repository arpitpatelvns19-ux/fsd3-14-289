
import { useState } from "react";

import BookList from "./components/BookList.jsx";
import MyButton from "./components/MyButton.jsx";
import StateTest from "./components/StateTest.jsx";
import Products from "./components/Product.jsx";
import Login from "./components/Login.jsx";

export default function App() {
  const [counter, setCounter] = useState(1);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Hello React
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <BookList />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          Counter: {counter}
        </h2>

        <button
          onClick={() => setCounter(counter + 1)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Click Me
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <MyButton />
        <MyButton />
        <MyButton />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <StateTest />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <Products />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <Login />
      </div>

    </div>
  );
}
