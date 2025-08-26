import React from "react";

const Todos = ({ allTasks, setAllTasks }) => {
  const handeldelete = (id) => {
    setAllTasks(allTasks.filter((item) => item.id !== id));
  };

  return (
    <>
      <div className="todos">


        {allTasks.map((item) => {
          return (
            <div key={item.id} className="task">
              <div>{item.task}</div>
              <div
                onClick={() => {
                  handeldelete(item.id);
                }}
                className="close"
              >
                X
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Todos;
