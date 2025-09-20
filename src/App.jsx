import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Modal from './components/Modal';
import SearchBar from './components/SearchBar';
import Stats from './components/Stats';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Create new task
  const createTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
  };

  // Update existing task
  const updateTask = (taskData) => {
    const updatedTasks = tasks.map(task =>
      task.id === editingTask.id ? { ...task, ...taskData } : task
    );
    setTasks(updatedTasks);
    setEditingTask(null);
    setIsModalOpen(false);
  };

  // Delete task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Toggle task completion
  const toggleTaskCompletion = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Open modal for editing
  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Open modal for creating
  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  // Filter tasks based on search term and status
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' ||
                         (filterStatus === 'completed' && task.completed) ||
                         (filterStatus === 'pending' && !task.completed);
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length,
    highPriority: tasks.filter(task => task.priority === 'high' && !task.completed).length
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="hero-section">
            <div className="hero-content">
              <h1 className="hero-title">Task Management Dashboard</h1>
              <p className="hero-subtitle">Organize your work and boost productivity</p>
              <button className="btn btn-primary btn-large" onClick={openCreateModal}>
                Create New Task
              </button>
            </div>
          </div>

          <Stats stats={stats} />

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
          />

          <TaskList
            tasks={filteredTasks}
            onEdit={openEditModal}
            onDelete={deleteTask}
            onToggleComplete={toggleTaskCompletion}
          />

          {filteredTasks.length === 0 && tasks.length > 0 && (
            <div className="no-results">
              <div className="empty-illustration">📋</div>
              <h3>No tasks found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}

          {tasks.length === 0 && (
            <div className="empty-state">
              <div className="empty-illustration">🚀</div>
              <h3>Welcome to TaskFlow</h3>
              <p>Create your first task to get started on your productivity journey</p>
              <button className="btn btn-primary" onClick={openCreateModal}>
                Create Your First Task
              </button>
            </div>
          )}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? updateTask : createTask}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}

export default App;