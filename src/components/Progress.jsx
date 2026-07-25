import React from "react";

export default function Progress({ completed, total, progress, dark }) {
  return (
    <div className="mt-6">

      <div className="flex justify-between items-center mb-2">

        <span
          className={`
          font-semibold
          ${dark ? "text-white" : "text-gray-800"}
          `}
        >
          Progress
        </span>


        <span
          className={`
          text-sm
          font-semibold
          px-3
          py-1
          rounded-full
          ${
            dark
            ? "bg-slate-700 text-white"
            : "bg-gray-100 text-gray-700"
          }
          `}
        >
          {completed}/{total} ({progress || 0}%)
        </span>

      </div>


      <div
        className={`
        w-full
        h-3
        rounded-full
        overflow-hidden
        ${
          dark
          ? "bg-slate-600"
          : "bg-gray-200"
        }
        `}
      >

        <div
          className="
          h-full
          bg-green-500
          rounded-full
          transition-all
          duration-500
          "
          style={{
            width: `${progress || 0}%`
          }}
        />

      </div>

    </div>
  );
}