import React, { useState } from "react";
import useTodo from "../../hooks/useTodo";

const Todo = () => {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodo();

  const [textTodo, setTextTodo] = useState<string>("");
  const handleAdd = () => {
    addTodo(textTodo);
    setTextTodo("");
  };

  const handleRemove = (id: string) => {
    removeTodo(id);
  };

  const handleToggle = (id: string) => {
    toggleTodo(id);
  };

  return (
    <div>
      <h1>todo</h1>

      <input
        className="border-2 border-blue-400 bg-black text-white"
        value={textTodo}
        onChange={(e) => setTextTodo(e.target.value)}
      />
      <button
        onClick={handleAdd}
        className="hover:text-blue-800 text-blue-400 duration-200 transition-all"
      >
        Add
      </button>

      {todos.map((item) => (
        <div className="flex flex-col items-center gap-2" key={item.id}>
          <p>{item.isCompleted ? <s>{item.text}</s> : item.text}</p>

          <button
            className="bg-red-400 text-white p-1 rounded-lg"
            onClick={() => handleRemove(item.id)}
          >
            Remove
          </button>

          <button
            className="bg-green-400 text-white p-1 rounded-lg"
            onClick={() => handleToggle(item.id)}
          >
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
};

export default Todo;
