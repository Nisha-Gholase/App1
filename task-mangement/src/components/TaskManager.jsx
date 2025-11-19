import React, { useState } from "react";

const TaskManager = () => {
  const [tasks] = useState([
    {
      id: 1,
      title: "UI Design",
      description: "Create dashboard UI",
      assigned_to: "Mrunal Patil",
      status: "Completed",
      priority: "High",
      start_date: "2024-12-01",
      end_date: "2024-12-05",
      image: "https://cdn-icons-png.flaticon.com/512/4206/4206277.png"
    },
    {
      id: 2,
      title: "Backend API",
      description: "Develop login API",
      assigned_to: "Vinit Patil",
      status: "In Progress",
      priority: "Medium",
      start_date: "2024-12-03",
      end_date: "2024-12-10",
      image: "https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
    },
    {
      id: 3,
      title: "Testing",
      description: "Perform unit testing",
      assigned_to: "Deepti Pundapal",
      status: "Pending",
      priority: "Low",
      start_date: "2024-12-05",
      end_date: "2024-12-15",
      image: "https://cdn-icons-png.flaticon.com/512/4359/4359963.png"
    }
  ]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Task Manager Dashboard
      </h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              width: "300px",
              padding: "15px",
              borderRadius: "10px",
              background: "#fff",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={task.image}
              alt={task.title}
              style={{ width: "100%", height: "160px", objectFit: "contain" }}
            />

            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <p>
              <strong>Assigned:</strong> {task.assigned_to}
            </p>
            <p>
              <strong>Status:</strong> {task.status}
            </p>
            <p>
              <strong>Priority:</strong> {task.priority}
            </p>

            <p>
              <strong>Start:</strong> {task.start_date}
            </p>
            <p>
              <strong>End:</strong> {task.end_date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManager;