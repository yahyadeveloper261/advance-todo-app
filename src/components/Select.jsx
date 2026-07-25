import React from 'react'

export default function Select({
  filterpriority,
  setFilterpriority,
  filterCategory,
  setFilterCategory
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">

      <select
        value={filterpriority}
        onChange={setFilterpriority}
        className="
          flex-1
          p-3
          rounded-xl
          border
          bg-white
          dark:bg-slate-700
          dark:text-white
          border-gray-300
          dark:border-slate-600
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >
        <option value="all">All Priority</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="low">Low</option>
      </select>


      <select
        value={filterCategory}
        onChange={setFilterCategory}
        className="
          flex-1
          p-3
          rounded-xl
          border
          bg-white
          dark:bg-slate-700
          dark:text-white
          border-gray-300
          dark:border-slate-600
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >
        <option value="all">All Category</option>
        <option value="work">Work</option>
        <option value="study">Study</option>
        <option value="personal">Personal</option>
      </select>

    </div>
  )
}