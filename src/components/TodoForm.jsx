import React from "react";

const TodoForm = React.forwardRef(
(
{
 value,
 onChange,
 dark,
 onKeyDown,
 duedate,
 setDuedate,
 priority,
 setPriority,
 category,
 setCategory,
 btn,
 editId
},
ref
) => {

const inputStyle = `
w-full
p-3
rounded-xl
border
outline-none
transition-all
duration-300
`;

return (
<div className="space-y-4">


<input
type="text"
placeholder="Enter Todo"
value={value}
ref={ref}
onChange={onChange}
onKeyDown={onKeyDown}
className={`
${inputStyle}

${
dark
?
`
bg-slate-700
text-white
border-slate-600
placeholder-gray-400
focus:ring-2
focus:ring-amber-500
`
:
`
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



<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">


<input
type="date"
value={duedate}
onChange={setDuedate}
className={`
${inputStyle}

${
dark
?
"bg-slate-700 text-white border-slate-600"
:
"bg-white text-gray-800 border-gray-300"
}
`}
/>



<select
value={priority}
onChange={setPriority}
className={`
${inputStyle}

${
dark
?
"bg-slate-700 text-white border-slate-600"
:
"bg-white text-gray-800 border-gray-300"
}
`}
>

<option value="medium">
Medium
</option>

<option value="high">
High
</option>

<option value="low">
Low
</option>

</select>




<select
value={category}
onChange={setCategory}
className={`
${inputStyle}

${
dark
?
"bg-slate-700 text-white border-slate-600"
:
"bg-white text-gray-800 border-gray-300"
}
`}
>

<option value="work">
Work
</option>

<option value="study">
Study
</option>

<option value="personal">
Personal
</option>

</select>


</div>




<button
onClick={btn}
className={`
w-full
py-3
rounded-xl
font-semibold
text-white
transition-all
duration-300
hover:scale-[1.02]
active:scale-95

${
editId === null
?
"bg-blue-500 hover:bg-blue-600"
:
"bg-green-500 hover:bg-green-600"
}

`}
>

{
editId === null
?
"Add Todo"
:
"Update Todo"
}

</button>



</div>
)

});

export default TodoForm;