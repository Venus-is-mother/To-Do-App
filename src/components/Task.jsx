import React from "react";
import { useDispatch } from "react-redux";

const Task = ({ task }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch({
      type: "DELETE_TASK",
      payload: task.id,
    });
  };

  const handleToggle = () => {
    dispatch({
      type: "TOGGLE_TASK",
      payload: task.id,
    });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#ffe6f0",
        padding: "12px 18px",
        marginBottom: "12px",
        borderRadius: "20px",
        boxShadow: "0 4px 10px rgba(255, 105, 180, 0.2)",
        transition: "0.3s",
      }}
    >
      <span
        onClick={handleToggle}
        style={{
          cursor: "pointer",
          textDecoration: task.isDone ? "line-through" : "none",
          color: task.isDone ? "#cc6699" : "#ff1493",
          fontWeight: "500",
        }}
      >
        {task.description}
      </span>

      <button
        onClick={handleDelete}
        style={{
          backgroundColor: "#ff69b4",
          border: "none",
          color: "white",
          padding: "6px 12px",
          borderRadius: "15px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ✖
      </button>
    </div>
  );
};

export default Task;
