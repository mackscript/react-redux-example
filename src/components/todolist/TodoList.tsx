import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../../store/store";

const TodoList: React.FC = () => {
  const dispatch = useDispatch();

  const { todos } = useSelector((state: RootState) => state.todo);

  // const [ths, setThis];
  const [inputValue, setInputValue] = useState<string>("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  const addValue = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "ADD_TODO", payload: inputValue });
    setInputValue("");
  };
  const toggleComplete = (id: number) => {
    dispatch({ type: "IS_COMPLETED", payload: id });
  };

  const handelEdit = (id: number) => {
    dispatch({ type: "EDIT_TODO", payload: { id, text: editValue } });
    setEditingId(0);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(0);
    setEditValue("");
  };

  const handelSwichEdit = (id: number) => {
    setEditingId(id);
    setEditValue(todos.find((el) => el.id === id)?.text || "");
  };

  const handelDelete = (id: number) => {
    // detelet item
    dispatch({ type: "DELETE_TODO", payload: id });
  };
  return (
    <div className="todo-container">
      <h1>My Task</h1>
      {/* input section  */}
      <form className="input-group">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          type="text"
          placeholder="Add a task"
        />
        <button onClick={(e) => addValue(e)} className="btn-add" type="submit">
          Add
        </button>
      </form>

      {/* list section  */}

      <ul className="todo-list">
        {todos.map((el) => (
          <li
            key={el.id}
            className={`todo-item ${el.isCompleted ? "completed" : ""}`}
          >
            {editingId === el.id ? (
              <div className="edit-mode">
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  type="text"
                />
                <div className="action-buttons">
                  <button
                    onClick={() => handelEdit(el.id)}
                    className="btn-edit"
                    type="button"
                  >
                    SAVE
                  </button>
                  <button onClick={cancelEdit} className="btn-cancel">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="view-mode" onClick={() => toggleComplete(el.id)}>
                <span className="todo-text">{el.text}</span>
                <button
                  className="btn-edit"
                  type="button"
                  onClick={() => handelSwichEdit(el.id)}
                >
                  Edit
                </button>
                <button
                  onClick={() => handelDelete(el.id)}
                  className="btn-delete"
                  type="button"
                >
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
