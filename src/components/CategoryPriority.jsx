import React from "react";

export default function CategoryPriority({ todo }) {
  return (
    <div
      className="
     flex 
     flex-col 
     sm:flex-row 
     gap-3 
     mt-3
         "
    >
      <span
        className={`
          px-3 py-1
          rounded-full
          text-sm
          font-semibold
          ${
            todo.priority === "high"
              ? "bg-red-100 text-red-600"
              : todo.priority === "medium"
                ? "bg-yellow-100 text-yellow-600"
                : "bg-green-100 text-green-600"
          }
        `}
      >
        {todo.priority}
      </span>

      <span
        className={`
          px-3 py-1
          rounded-full
          text-sm
          font-semibold
          ${
            todo.category === "work"
              ? "bg-blue-100 text-blue-600"
              : todo.category === "study"
                ? "bg-purple-100 text-purple-600"
                : "bg-green-100 text-green-600"
          }
        `}
      >
        {todo.category}
      </span>
    </div>
  );
}
