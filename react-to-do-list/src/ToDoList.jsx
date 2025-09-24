import React, { useState } from 'react';

function ToDoList() {

    const [tasks, setTasks] = useState(["Call Home", "Buy Groceries", "Pay Bills"]);
    const [newTask, setNewTask] = useState(''); 

    function addTask() {
        if(newTask.trim() !== '') {
        setTasks(t => [...t, newTask]);
        setNewTask('');
        }


    }

    function handleInputChange(event) {
        setNewTask(event.target.value);

    }
    function deleteTask(index) {
        setTasks(t => t.filter((_, i) => i !== index));
    
    }
    
    function editTask(index) {    
        const editedTask = prompt("Edit the task:", tasks[index]);
        if (editedTask !== null && editedTask.trim() !== '') {
            setTasks(t => t.map((task, i) => i === index ? editedTask : task));
        }   


    }

    function movetaskup(index) {
        if (index === 0) return;
        setTasks(t => {
            const newTasks = [...t];
            [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]];
            return newTasks;
        });
    }

    function movetaskdown(index) {

        if (index === tasks.length - 1) return;
        setTasks(t => {
            const newTasks = [...t];
            [newTasks[index + 1], newTasks[index]] = [newTasks[index], newTasks[index + 1]];
            return newTasks;
        });

    }

    return (
        <div className='todo-list'>
            <h1>To-Do List</h1>
            <div className='input-section'>
                <input 
                    type="text" 
                    value={newTask}
                    onChange={handleInputChange}
                    placeholder="Enter a new task"
                />
                <button className = "add-button" onClick={addTask}>Add Task</button>
            </div>
            <ol>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}  
                        <button className = "edit-task"onClick={() => editTask(index)}>Edit</button>
                        <button className = "delete-button" onClick={() => deleteTask(index)}>Delete</button>
                        <button className = "move-button"onClick={() => movetaskup(index)}>Up</button>
                        <button className = "move-button" onClick={() => movetaskdown(index)}>Down</button>
                    </li>
                ))}
            </ol>   
         </div>
    );       


}
export default ToDoList;