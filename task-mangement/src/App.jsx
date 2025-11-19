import React from 'react';
import TaskManager from './components/TaskManager';

export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      <main className="app-main">
        <TaskManager />
      </main>
    </div>
  );
}