import React from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import TaskStats from './TaskStats';

function App() {
    
    
    return (
        <div className="container">
            <h1>Менеджер задач (Redux)</h1>
            <TaskForm />
            <TaskStats />
            <TaskList />
        </div>
    );
}

export default App;