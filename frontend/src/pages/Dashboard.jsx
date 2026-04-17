import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api';
import { Plus, Trash2, Edit2, LogOut } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'pending' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      if(err.response?.status === 401) handleLogout();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    try {
      await axios.post('/tasks', newTask);
      setNewTask({ title: '', description: '', status: 'pending' });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id, currentStatus) => {
    const statuses = ['pending', 'in-progress', 'completed'];
    const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];
    
    try {
      await axios.put(`/tasks/${id}`, { status: nextStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-layout animate-fade-in">
      <div className="header">
        <div>
          <h1>Your Tasks</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your day effectively</p>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="glass-panel task-form-panel">
        <form onSubmit={handleCreateTask} style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 200px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Task Title" 
              value={newTask.title}
              onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              required
            />
          </div>
          <div style={{ flex: '2 1 300px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Description (optional)" 
              value={newTask.description}
              onChange={(e) => setNewTask({...newTask, description: e.target.value})}
            />
          </div>
          <button type="submit" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '44px' }}>
            <Plus size={18} /> Add Task
          </button>
        </form>
      </div>

      <div className="tasks-grid">
        {tasks.map(task => (
          <div key={task._id} className="glass-panel task-card">
            <div className="task-header">
              <h3 className="task-title">{task.title}</h3>
              <span 
                className={`badge badge-${task.status}`}
                style={{ cursor: 'pointer' }}
                onClick={() => handleStatusChange(task._id, task.status)}
                title="Click to toggle status"
              >
                {task.status.replace('-', ' ')}
              </span>
            </div>
            {task.description && <p className="task-desc">{task.description}</p>}
            
            <div className="task-actions" style={{ marginTop: '15px', justifyContent: 'flex-end' }}>
              <button onClick={() => handleDelete(task._id)} className="btn btn-danger" style={{ padding: '8px 12px' }}>
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            No tasks found. Add your first task above!
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
