import React from "react";

export default function Sort({ sort, setSort, dark }) {
  return (
    <select
      value={sort}
      onChange={setSort}
      className={`
        w-full
        p-3
        mb-2
        rounded-xl
        border
        outline-none
        shadow-sm
        transition-all
        duration-300

        ${
          dark
          ?
          `
          bg-slate-700
          text-white
          border-slate-600
          focus:ring-2
          focus:ring-amber-500
          `
          :
          `
          bg-white
          text-gray-800
          border-gray-300
          focus:ring-2
          focus:ring-blue-500
          `
        }
      `}
    >

      <option value="default">
        Default Sort
      </option>

      <option value="priority">
        Priority
      </option>

      <option value="duedate">
        Due Date
      </option>

    </select>
  );
}