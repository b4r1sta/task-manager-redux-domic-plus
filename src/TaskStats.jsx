import React from 'react';
import { useSelector } from 'react-redux';
import { selectAllTasks, selectActiveTasks, selectCompletedTasks } from './tasksSlice';

export default function TaskStats() {
    
    const total = useSelector(selectAllTasks).length;
    const active = useSelector(selectActiveTasks).length;
    const completed = useSelector(selectCompletedTasks).length;

    return (
        <div className="stats">
            <span>Всего: {total}</span>
            <span>Активных: {active}</span>
            <span>Выполненных: {completed}</span>
        </div>
    );
}