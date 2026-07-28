import { useEffect, useState } from "react";
import { useRef } from "react";
import TodoForm from "../components/TodoForm";
import Search from "../components/Search";
import FilterButton from "../components/FilterButton";
import Select from "../components/Select";
import Sort from "../components/Sort";
import Progress from "../components/Progress";
import ClearMarked from "../components/ClearMarkedTodos";
import ClearAllTodos from "../components/ClearAllTodos";
import Dark from "../components/Dark";
import CheckBox from "../Components/CheckBox";
import DelEdit from "../components/DelEdit";
import CategoryPriority from "../components/CategoryPriority";

export default function Todo() {
  const inputRef = useRef(null);
  ///useSatates
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filtercompleted, setFiltercompleted] = useState("all");
  const [duedate, setDuedate] = useState("");

  const [priority, setPriority] = useState("medium");
  const [filterpriority, setFilterpriority] = useState("all");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("work");
  const [filterCategory, setFilterCategory] = useState("all");
  ////useEffects
  const [dark, setDark] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dark")) || false;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("dark", JSON.stringify(dark));
    } catch {
      console.log("Dark mode save error");
    }
  }, [dark]);
  // Todos State (Load from LocalStorage)
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("todos")) || [];
    } catch {
      return [];
    }
  });

  // Save Todos to LocalStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ================= Enter Key =================
  const HandleKey = (e) => {
    if (e.key === "Enter") {
      AddUpdate();
    }
  };

  // ================= CRUD Operations =================

  // Add / Update Todo
  const AddUpdate = () => {
    if (!input.trim()) {
      alert("Please enter a todo");
      return;
    }

    if (!duedate) {
      alert("Please select a due date");
      return;
    }
    if (editId !== null) {
      setTodos((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                name: input.trim(),
                date: duedate,
                priority: priority,
                category: category,
              }
            : item,
        ),
      );

      setEditId(null);
    } else {
      setTodos((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          name: input.trim(),
          completed: false,
          date: duedate,
          priority: priority,
          category: category,
        },
      ]);
    }

    setInput("");
    setDuedate("");
    setPriority("medium");
    setCategory("work");
  };

  // Edit Todo
  const edit = (id) => {
    const task = todos.find((item) => item.id === id);

    if (task) {
      setInput(task.name);
      setDuedate(task.date);
      setPriority(task.priority);
      setCategory(task.category);
      setEditId(id);
      setTimeout(() => {
        inputRef.current.focus();
      }, 0);
    }
  };

  // Delete Todo
  const del = (id) => {
    const ok = window.confirm("Delete this todo?");

    if (!ok) return;

    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  //Clear_all
  const ClearAll = () => {
    const ok = window.confirm("Remove all todos?");
    if (ok) {
      setTodos([]);
      return;
    }
  };
  ///clear marked
  const clearMarked = () => {
    const ok = window.confirm("Remove all marked todos?");
    if (!ok) return;
    setTodos((prev) => prev.filter((item) => !item.completed));
  };
  // Toggle Completed
  const toggleCompleted = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  ///***************************Progess_bar Logic**************////
  const completed = todos.filter((prev) => prev.completed).length;
  const total = todos.length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
  ///**********************************Sorting */
  const PriorityOrder = {
    high: 1,
    medium: 2,
    low: 3,
  };
  const sortedTodos = [...todos].sort((a, b) => {
    return sort === "default"
      ? 0
      : sort === "priority"
        ? PriorityOrder[a.priority] - PriorityOrder[b.priority]
        : new Date(a.date) - new Date(b.date);
  });

  ///
  const filterTodos = sortedTodos
    .filter((prev) =>
      filterCategory === "all" ? true : prev.category === filterCategory,
    )
    .filter((prev) =>
      filtercompleted === "all"
        ? true
        : filtercompleted === "marked"
          ? prev.completed
          : !prev.completed,
    )
    .filter((prev) =>
      filterpriority === "all" ? true : prev.priority === filterpriority,
    )
    .filter((prev) => prev.name.toLowerCase().includes(search.toLowerCase()));
  ////************************IsOverRide Date */

  ///////broswer Futures
  return (
    <div
      className={
        dark
          ? "min-h-screen flex justify-center items-start pt-10 px-4 bg-slate-900 transition-colors duration-300"
          : "min-h-screen flex justify-center items-start pt-10 px-4 bg-gray-100 transition-colors duration-300"
      }
    >
      <div
        className={
          dark
            ? "w-full max-w-xl bg-slate-800 p-6 rounded-2xl shadow-xl shadow-black/30 transition-all duration-300"
            : "w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl shadow-gray-300 transition-all duration-300"
        }
      >
        <h1
          className={
            dark
              ? "text-4xl font-extrabold text-center text-white mb-6 tracking-wide"
              : "text-4xl font-extrabold text-center text-slate-800 mb-6 tracking-wide"
          }
        >
          ✨ Todo App
        </h1>

        <Dark setDark={() => setDark(!dark)} dark={dark} />

        <TodoForm
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={HandleKey}
          dark={dark}
          duedate={duedate}
          setDuedate={(e) => setDuedate(e.target.value)}
          priority={priority}
          setPriority={(e) => setPriority(e.target.value)}
          category={category}
          setCategory={(e) => setCategory(e.target.value)}
          btn={AddUpdate}
          editId={editId}
          ref={inputRef}
        />

        <Search
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          dark={dark}
        />

        <Sort
          dark={dark}
          sort={sort}
          setSort={(e) => setSort(e.target.value)}
        />

        <Select
          dark={dark}
          filterpriority={filterpriority}
          setFilterpriority={(e) => setFilterpriority(e.target.value)}
          filterCategory={filterCategory}
          setFilterCategory={(e) => setFilterCategory(e.target.value)}
        />

        <FilterButton
          all={() => setFiltercompleted("all")}
          marked={() => setFiltercompleted("marked")}
          pending={() => setFiltercompleted("pending")}
          filtercompleted={filtercompleted}
        />

        {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-5">No todos yet 🎯</p>
        )}

        <Progress
          dark={dark}
          completed={completed}
          total={total}
          progress={progress}
        />

        {/* Todo List */}
        <ul className="mt-5 space-y-3">
          {filterTodos.map((todo) => (
            <li
              key={todo.id}
              className={`
  
flex
flex-col
sm:flex-row
sm:items-center
justify-between
gap-4

    ${
      dark
        ? "bg-slate-700 text-white hover:bg-slate-600"
        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
    p-4
    rounded-xl
    transition
  `}
            >
              <CheckBox
                Dark={dark}
                checked={todo.completed}
                toggleCompleted={() => toggleCompleted(todo.id)}
                todo={todo}
              />

              <CategoryPriority dark={dark} todo={todo} />

              <DelEdit
                dark={dark}
                edit={() => edit(todo.id)}
                del={() => del(todo.id)}
              />
            </li>
          ))}
        </ul>

        {/* Clear Button */}
        <ClearAllTodos todos={todos} onClick={ClearAll} dark={dark} />

        <ClearMarked
          dark={dark}
          todos={todos}
          completed={completed}
          onClick={clearMarked}
        />
      </div>
    </div>
  );
}
