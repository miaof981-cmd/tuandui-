import React, { useState } from 'react';
import { format } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';

function TaskCard({ task, onComplete, priorityClass }) {
  const { user } = useAuth();
  const [showDetails, setShowDetails] = useState(false);

  const getPriorityIcon = (priority) => {
    const icons = {
      red: '🔥',
      orange: '⚡',
      yellow: '☀️',
      blue: '💧'
    };
    return icons[priority] || '';
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: 'status-pending',
      'in-progress': 'status-in-progress',
      completed: 'status-completed'
    };
    return classes[status] || '';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: '未开始',
      'in-progress': '进行中',
      completed: '已完成'
    };
    return texts[status] || status;
  };

  const handleComplete = () => {
    onComplete(task.id);
  };

  const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'completed';

  return (
    <div className={`card task-card ${priorityClass}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span className={`priority-dot ${priorityClass}`}></span>
            <span style={{ marginRight: '8px' }}>{getPriorityIcon(task.priority)}</span>
            <h3 style={{ margin: 0, fontSize: '16px' }}>{task.title}</h3>
          </div>
          
          {task.detail && (
            <p style={{ color: '#666', marginBottom: '10px', fontSize: '14px' }}>
              {task.detail}
            </p>
          )}

          <div className="task-meta">
            <span>📅 {format(new Date(task.deadline), 'MM月dd日')}</span>
            <span className={`task-status ${getStatusClass(task.status)}`}>
              {getStatusText(task.status)}
            </span>
            {task.assigneeId && (
              <div className="member-avatar" style={{ fontSize: '12px' }}>
                {task.assigneeName ? task.assigneeName.charAt(0) : 'U'}
              </div>
            )}
            {isOverdue && (
              <span style={{ color: '#dc3545', fontWeight: 'bold' }}>⚠️ 已逾期</span>
            )}
          </div>

          {task.checklist && task.checklist.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                清单进度: {task.checklist.filter(item => item.done).length} / {task.checklist.length}
              </div>
              <div style={{ width: '100%', height: '4px', backgroundColor: '#e9ecef', borderRadius: '2px' }}>
                <div 
                  style={{ 
                    width: `${(task.checklist.filter(item => item.done).length / task.checklist.length) * 100}%`,
                    height: '100%',
                    backgroundColor: '#007bff',
                    borderRadius: '2px'
                  }}
                ></div>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
          {task.status !== 'completed' && (
            <button 
              className="btn btn-primary"
              onClick={handleComplete}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              完成
            </button>
          )}
          <button 
            className="btn btn-secondary"
            onClick={() => setShowDetails(!showDetails)}
            style={{ padding: '6px 12px', fontSize: '12px' }}
          >
            {showDetails ? '收起' : '详情'}
          </button>
        </div>
      </div>

      {showDetails && (
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #e9ecef' }}>
          {task.checklist && task.checklist.length > 0 && (
            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>任务清单:</h4>
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {task.checklist.map((item, index) => (
                  <li key={index} style={{ 
                    textDecoration: item.done ? 'line-through' : 'none',
                    color: item.done ? '#666' : '#333',
                    marginBottom: '4px'
                  }}>
                    {item.content}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {task.repeatType && task.repeatType !== 'once' && (
            <div style={{ fontSize: '12px', color: '#666' }}>
              重复类型: {task.repeatType === 'daily' ? '每日' : 
                        task.repeatType === 'weekly' ? '每周' : 
                        task.repeatType === 'custom' ? '自定义' : task.repeatType}
            </div>
          )}
          
          {task.autoExtend && (
            <div style={{ fontSize: '12px', color: '#666' }}>
              自动顺延: 是 (已顺延 {task.extendCount || 0} 次)
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskCard;
