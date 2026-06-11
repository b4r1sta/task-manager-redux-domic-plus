import { createSlice } from '@reduxjs/toolkit';


const loadFromLocalStorage = () => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: loadFromLocalStorage(),
    reducers: {
        addTask: {
            reducer(state, action) {
                state.push(action.payload);
            },
            prepare(text, tag) {
                return {
                    payload: {
                        id: Date.now(),
                        text,
                        completed: false,
                        date: new Date().toLocaleString('ru-RU'),
                        tag
                    }
                };
            }
        },
        toggleTask(state, action) {
            const task = state.find(t => t.id === action.payload);
            if (task) {
                task.completed = !task.completed;
            }
        },
        deleteTask(state, action) {
            return state.filter(t => t.id !== action.payload);
        }
    }
});


export const { addTask, toggleTask, deleteTask } = tasksSlice.actions;


export const selectAllTasks = (state) => state.tasks;
export const selectActiveTasks = (state) => state.tasks.filter(task => !task.completed);
export const selectCompletedTasks = (state) => state.tasks.filter(task => task.completed);


export default tasksSlice.reducer;