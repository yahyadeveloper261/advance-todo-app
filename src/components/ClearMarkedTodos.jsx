import React from "react";

export default function ClearMarked({ todos, onClick }) {
  return (
    <div>
      {
        todos.some(todo => todo.completed) && (
          <button
            onClick={onClick}
            className="
    mt-5
    w-full
    px-5
    py-3
    rounded-lg
    bg-green-600
    text-white
    font-semibold
    hover:bg-green-700
    transition
  "
>
          
            Clear Marked
          </button>
        )
      }
    </div>
  );
}