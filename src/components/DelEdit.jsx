import React from "react";

export default function DelEdit({ edit, del }) {
  return (
    <div className="flex gap-2">

      <button
        onClick={edit}
        className="
          px-4
          py-2
          rounded-lg
          bg-blue-500
          text-white
          font-medium
          hover:bg-blue-600
          hover:scale-105
          active:scale-95
          transition
          duration-200
        "
      >
        Edit
      </button>


      <button
        onClick={del}
        className="
          px-4
          py-2
          rounded-lg
          bg-red-500
          text-white
          font-medium
          hover:bg-red-600
          hover:scale-105
          active:scale-95
          transition
          duration-200
        "
      >
        Delete
      </button>

    </div>
  );
}