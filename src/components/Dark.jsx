import React from "react";

export default function Dark({ dark, setDark }) {
  return (
    <div className="flex justify-end mb-5">

      <button
        onClick={setDark}
        className={`
          flex
          items-center
          gap-2
          px-5
          py-2.5
          rounded-full
          font-semibold
          shadow-md
          transition-all
          duration-300
          hover:scale-105
          active:scale-95

          ${
            dark
            ? `
              bg-white
              text-slate-900
              shadow-white/20
              hover:bg-gray-200
            `
            :
            `
              bg-slate-900
              text-white
              shadow-black/30
              hover:bg-slate-700
            `
          }
        `}
      >

        <span className="text-lg">
          {dark ? "☀️" : "🌙"}
        </span>

        <span>
          {dark ? "Light Mode" : "Dark Mode"}
        </span>

      </button>

    </div>
  );
}