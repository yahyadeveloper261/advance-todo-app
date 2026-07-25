import React from "react";

export default function Search({ value, onChange, dark }) {
  return (
    <input
      type="text"
      placeholder="Search Todo..."
      value={value}
      onChange={onChange}
      aria-label="Search Todo"
      className={`
        w-full
        p-3
        my-2
        rounded-xl
        border
        outline-none
        shadow-sm
        transition-all
        duration-300

        ${
          dark
            ? `
            bg-slate-700
            text-white
            border-slate-600
            placeholder-gray-400
            focus:ring-2
            focus:ring-amber-500
            `
            : `
            bg-white
            text-gray-800
            border-gray-300
            placeholder-gray-400
            focus:ring-2
            focus:ring-blue-500
            `
        }
      `}
    />
  );
}