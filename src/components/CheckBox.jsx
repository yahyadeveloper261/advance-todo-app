import React from "react";

export default function CheckBox({ checked, toggleCompleted, todo }) {
  return (
    <div>
      <div className="flex items-center gap-3 w-full">
        <input
          type="checkbox"
          checked={checked}
          onChange={toggleCompleted}
          className="w-5 h-5 shrink-0"
        />
        <span
          className={`
flex-1 
font-medium 
break-word
${todo.completed ? "line-through opacity-50" : ""}
`}
        >
          {todo.name} - {todo.date}
        </span>
      </div>
    </div>
  );
}
