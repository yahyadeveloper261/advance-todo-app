import React from "react";

export default function FilterButton({
  all,
  marked,
  pending,
  filtercompleted
}) {
  return (
    <div className="flex gap-3 mt-5 flex-wrap">

      <button
        onClick={all}
        className={`
          px-5 py-2
          rounded-full
          font-medium
          transition
          duration-200
          hover:scale-105
          active:scale-95

          ${
            filtercompleted === "all"
            ? "bg-blue-600 text-white"
            : "bg-blue-100 text-blue-600"
          }
        `}
      >
        All
      </button>


      <button
        onClick={marked}
        className={`
          px-5 py-2
          rounded-full
          font-medium
          transition
          duration-200
          hover:scale-105
          active:scale-95

          ${
            filtercompleted === "marked"
            ? "bg-green-600 text-white"
            : "bg-green-100 text-green-600"
          }
        `}
      >
        Marked
      </button>


      <button
        onClick={pending}
        className={`
          px-5 py-2
          rounded-full
          font-medium
          transition
          duration-200
          hover:scale-105
          active:scale-95

          ${
            filtercompleted === "pending"
            ? "bg-gray-600 text-white"
            : "bg-gray-100 text-gray-600"
          }
        `}
      >
        Pending
      </button>

    </div>
  );
}