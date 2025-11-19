import React from 'react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className={task-item ${task.completed ? 'completed' : ''}}>
      <img src={task.image} alt={task.title} onError={(e)=>{ e.currentTarget.src = 'https://images.unsplash.com/photo-1508923567004-3a6b8004f3d1?w=800&q=60'; }} />
      <div className="task-meta">
        <h3 className="task-title">{task.title}</h3>
        <p className="task-desc">{task.description || 'No description'}</p>
        <div style={{marginTop:8, display:'flex', gap:8, alignItems:'center'}}>
          <button className="btn btn-ghost" onClick={()=>onToggle(task.id)}>{task.completed ? 'Undo' : 'Complete'}</button>
          <button className="btn" onClick={()=>onEdit(task)}>Edit</button>
          <button className="btn btn-danger" onClick={()=>{ if(window.confirm('Delete this task?')) onDelete(task.id); }}>Delete</button>
        </div>
      </div>
    </div>
  );
}