import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format, isToday } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import Calendar from './Calendar';
import TaskCard from './TaskCard';

function TeamPlans() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { teams, getTodayTasks, getFutureTasks, completeTask } = useTasks();
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const team = teams.find(t => t.id === teamId);
  const todayTasks = getTodayTasks(teamId);
  const futureTasks = getFutureTasks(teamId);

  if (!team) {
    return <div className="container">团队不存在</div>;
  }

  const handleTaskComplete = (taskId) => {
    completeTask(taskId);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowCalendar(false);
  };

  const getPriorityClass = (priority) => {
    const classes = {
      red: 'priority-red',
      orange: 'priority-orange', 
      yellow: 'priority-yellow',
      blue: 'priority-blue'
    };
    return classes[priority] || '';
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>{team.name}</h1>
          <p style={{ color: '#666', marginTop: '5px' }}>
            邀请码: {team.inviteCode}
          </p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowCalendar(true)}
          >
            📅 日历
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => navigate(`/team/${teamId}/create`)}
          >
            + 添加计划
          </button>
        </div>
      </div>

      {/* 今日计划 */}
      <div>
        <h2 className="section-title">
          📅 今日计划 ({format(new Date(), 'MM月dd日')})
        </h2>
        {todayTasks.length > 0 ? (
          todayTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleTaskComplete}
              priorityClass={getPriorityClass(task.priority)}
            />
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#666' }}>今天没有计划任务</p>
          </div>
        )}
      </div>

      <div className="divider"></div>

      {/* 未来计划 */}
      <div>
        <h2 className="section-title">📋 未来计划</h2>
        {futureTasks.length > 0 ? (
          futureTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleTaskComplete}
              priorityClass={getPriorityClass(task.priority)}
            />
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#666' }}>暂无未来计划</p>
          </div>
        )}
      </div>

      {showCalendar && (
        <Calendar
          onClose={() => setShowCalendar(false)}
          onDateSelect={handleDateSelect}
          teamId={teamId}
        />
      )}
    </div>
  );
}

export default TeamPlans;
