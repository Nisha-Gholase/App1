import React, { useState } from 'react';

function uid() { return 't_' + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4); }

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title required');

    const newTask = {
      id: uid(),
      title: title.trim(),
      description: desc.trim(),
      image: image.trim() || 'https://images.unsplash.com/photo-1508923567004-3a6b8004f3d1?w=800&q=60',
      completed: false,
      createdAt: Date.now()
    };

    onAdd(newTask);
    setTitle(''); setDesc(''); setImage('');
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 style={{marginTop:0}}>Add new task</h3>
      <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
      <textarea className="input" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description (optional)" rows={3} />
      <input className="input" value={image} onChange={e=>setImage(e.target.value)} placeholder="Image URL (optional)" />
      <div style={{display:'flex', gap:8}}>
        <button className="btn btn-primary" type="submit">Add Task</button>
        <button type="button" className="btn btn-ghost" onClick={()=>{ setTitle(''); setDesc(''); setImage(''); }}>Clear</button>
      </div>
    </form>
  );
}