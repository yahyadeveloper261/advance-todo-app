import React from "react";

export default function ClearAllTodos({ todos, onClick }) {
  return (
    <div>
      {
        todos.length > 0 && (
          <button
            onClick={onClick}
            className="
    mt-5
    w-full
    px-5
    py-3
    rounded-lg
    bg-red-600
    text-white
    font-semibold
    hover:bg-red-400
    transition
  "

          >
            Clear All
          </button>
        )
      }
    </div>
  );
}