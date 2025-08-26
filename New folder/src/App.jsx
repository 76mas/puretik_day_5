import React, { useState } from "react";


import "./app.css";
import Header from "../components/header";
import ssss from "./img/ssss.svg";
import HeroText from "../components/herotext";
import Action from "../components/action";
import Container from "../components/container";
import Todos from "../components/todos.jsx";
export const App = () => {
  const [task, setTask] = useState("");
  const [allTasks, setAllTasks] = useState([]);
  const [section, setsection] = useState("home");

  const handelAddTassk = () => {
    if (task.trim() === "") {
      setTask("");
      return;
    }
    setAllTasks([...allTasks, { id: Date.now(), task: task }]);
    console.log(allTasks);
    setTask("");
  };

  return (
    <div className="App">
      <Header section={section} setsection={setsection} />
      {section === "home" ? (
        <>
          <HeroText
            h={"Welcome ."}
            p={"This is my first challenge with Html&CSS."}
          />
          <section className="welcome-sec">
            <Container>
              <div className="img">
                <img src={ssss} alt="sd" />
              </div>
            </Container>
            <div className="text-buttom">
              <h2>
                This app cteated by <span>Aon2023</span>
              </h2>
            </div>
          </section>
        </>
      ) : (
        <>
          {" "}
          <HeroText
            h={"Simple ToDo App"}
            p={"This todo app for test design. "}
          />
          <section className="todo-sec">
            <Container>
              <Action
                task={task}
                setTask={setTask}
                allTasks={allTasks}
                setAllTasks={setAllTasks}
              />
              <Todos allTasks={allTasks} setAllTasks={setAllTasks} />
              <div className="counter">
                <p>
                  Total List : <span className="count">{allTasks.length}</span>
                </p>
              </div>
              <div className="add-button-mobile-parent">
                <button
                  onClick={() => {
                    handelAddTassk();
                  }}
                  className="add-button-mobile"
                >
                  + Add New
                </button>
              </div>
            </Container>
          </section>
        </>
      )}
    </div>
  );
};
