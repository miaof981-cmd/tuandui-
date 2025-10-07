import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format, isToday, isAfter, isBefore, addDays } from 'date-fns';

const TaskContext = createContext();

export function useTasks() {
  return useContext(TaskContext);
}

export function TaskProvider({ children }) {
  const [teams, setTeams] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // 从localStorage加载数据
    const savedTeams = localStorage.getItem('teams');
    const savedTasks = localStorage.getItem('tasks');
    const savedUsers = localStorage.getItem('users');

    if (savedTeams) setTeams(JSON.parse(savedTeams));
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
  }, []);

  useEffect(() => {
    // 保存数据到localStorage
    localStorage.setItem('teams', JSON.stringify(teams));
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('users', JSON.stringify(users));
  }, [teams, tasks, users]);

  const createTeam = (teamData) => {
    const newTeam = {
      id: uuidv4(),
      ...teamData,
      createdAt: new Date().toISOString()
    };
    setTeams(prev => [...prev, newTeam]);
    return newTeam;
  };

  const createTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      checklist: taskData.checklist || []
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const getTasksByTeam = (teamId) => {
    return tasks.filter(task => task.teamId === teamId);
  };

  const getTasksByDate = (teamId, date) => {
    const teamTasks = getTasksByTeam(teamId);
    return teamTasks.filter(task => {
      const taskDate = new Date(task.deadline);
      return format(taskDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
    });
  };

  const getTodayTasks = (teamId) => {
    const teamTasks = getTasksByTeam(teamId);
    return teamTasks.filter(task => {
      const taskDate = new Date(task.deadline);
      return isToday(taskDate);
    }).sort((a, b) => {
      const priorityOrder = { red: 1, orange: 2, yellow: 3, blue: 4, none: 5 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  };

  const getFutureTasks = (teamId) => {
    const teamTasks = getTasksByTeam(teamId);
    const today = new Date();
    return teamTasks.filter(task => {
      const taskDate = new Date(task.deadline);
      return isAfter(taskDate, today);
    }).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  };

  const completeTask = (taskId) => {
    updateTask(taskId, { status: 'completed' });
  };

  const extendTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && task.autoExtend && task.extendCount < 3) {
      const newDeadline = addDays(new Date(task.deadline), 1);
      updateTask(taskId, {
        deadline: newDeadline.toISOString(),
        extendCount: (task.extendCount || 0) + 1,
        status: 'pending'
      });
    }
  };

  const addUser = (userData) => {
    const newUser = {
      id: uuidv4(),
      ...userData
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const value = {
    teams,
    tasks,
    users,
    createTeam,
    createTask,
    updateTask,
    deleteTask,
    getTasksByTeam,
    getTasksByDate,
    getTodayTasks,
    getFutureTasks,
    completeTask,
    extendTask,
    addUser
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}
