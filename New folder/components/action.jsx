import Container from "./container";
import "../src/app.css";
import React, { useState } from "react";

// import { useTodos } from "../context/stateMangment";
const Action = ({ allTasks, setAllTasks, task, setTask }) => {
  //   const { task, setTask, addTask, setAddTask, allTasks, setAllTasks } =
  //     useTodos();

  const handelAddTassk = () => {
    setAllTasks([...allTasks, { id: Date.now(), task: task }]);
    console.log(allTasks);
    setTask("");
  };

  return (
    <>
      <div className="action">
        <input
          value={task}
          onChange={(event) => {
            setTask(event.target.value);
          }}
          type="text"
          placeholder="Write Text here . . ."
        />
        <button
          onClick={() => {
            handelAddTassk();
          }}
          className="add-button"
        >
          + Add New
        </button>
      </div>
    </>
  );
};

export default Action;
