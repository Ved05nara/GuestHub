import React, { useState, useEffect } from 'react';
import TaskCard from './TaskCard';
import './../../styles/components.css';

const TaskDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // all, pending, in-progress, completed

  useEffect(() => {
    // Fetch tasks from API
    const fetchTasks = async () => {
      try {
        // Simulated API response
        const mockTasks = [
          { id: 1, title: 'Clean Room 101', description: 'Standard cleaning for check-out', status: 'pending', priority: 'high', assignedTo: 'You', deadline: '2025-09-10 14:00' },
          { id: 2, title: 'Maintain AC in Room 205', description: 'Guest reported AC not cooling properly', status: 'in-progress', priority: 'urgent', assignedTo: 'You', deadline: '2025-09-10 10:00' },
          { id: 3, title: 'Restock minibar in Suite 301', description: 'Standard restocking procedure', status: 'completed', priority: 'medium', assignedTo: 'You', deadline: '2025-09-09 16:00' }
        ];
        
        setTasks(mockTasks);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      }
    };
    
    fetchTasks();
  }, []);

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    
    // In a real app, you would send this update to the backend
    console.log(`Task ${taskId} status updated to ${newStatus}`);
  };

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  return (
    <div className="task-dashboard">
      <div className="dashboard-header">
        <h2>Task Management</h2>
        <div className="filter-controls">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Tasks
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'in-progress' ? 'active' : ''} 
            onClick={() => setFilter('in-progress')}
          >
            In Progress
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>
      
      <div className="tasks-container">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onStatusUpdate={updateTaskStatus}
            />
          ))
        ) : (
          <p>No tasks found with the selected filter.</p>
        )}
      </div>
    </div>
  );
};

export default TaskDashboard;