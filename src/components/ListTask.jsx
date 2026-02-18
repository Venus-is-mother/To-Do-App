import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks);

  return (
    <div
      style={{
        maxWidth: "450px",
        margin: "40px auto",
        padding: "20px",
        backgroundColor: "#fff0f5",
        borderRadius: "25px",
        boxShadow: "0 8px 20px rgba(255, 105, 180, 0.2)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#ff1493",
          marginBottom: "20px",
        }}
      >
        🌸 My Task List 🌸
      </h2>

      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#cc6699" }}>
          No tasks yet. Add something!
        </p>
      ) : (
        tasks.map((task) => (
          <Task key={task.id} task={task} />
        ))
      )}
    </div>
  );
};

export default ListTask;
