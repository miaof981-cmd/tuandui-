import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { useTasks } from '../contexts/TaskContext';

function Calendar({ onClose, onDateSelect, teamId }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { getTasksByDate } = useTasks();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // 添加前面的空白日期
  const startDay = monthStart.getDay();
  const emptyDays = Array.from({ length: startDay }, (_, i) => null);

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleDateClick = (date) => {
    onDateSelect(date);
  };

  const getTaskCount = (date) => {
    const tasks = getTasksByDate(teamId, date);
    return tasks.length;
  };

  const getTaskCountColor = (count) => {
    if (count === 0) return '#e9ecef';
    if (count <= 3) return '#28a745';
    if (count <= 6) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="calendar-popup">
      <div className="calendar-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>{format(currentDate, 'yyyy年MM月')}</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={handlePrevMonth}>
              ←
            </button>
            <button className="btn btn-secondary" onClick={handleNextMonth}>
              →
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', marginBottom: '20px' }}>
          {['日', '一', '二', '三', '四', '五', '六'].map(day => (
            <div key={day} style={{ 
              padding: '10px', 
              textAlign: 'center', 
              fontWeight: 'bold',
              backgroundColor: '#f8f9fa',
              fontSize: '14px'
            }}>
              {day}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px' }}>
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} style={{ height: '40px' }}></div>
          ))}
          
          {monthDays.map(day => {
            const taskCount = getTaskCount(day);
            const isToday = isSameDay(day, new Date());
            
            return (
              <div
                key={day.toISOString()}
                onClick={() => handleDateClick(day)}
                style={{
                  height: '40px',
                  padding: '5px',
                  cursor: 'pointer',
                  border: '1px solid #e9ecef',
                  backgroundColor: isToday ? '#e3f2fd' : 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  position: 'relative'
                }}
              >
                <span style={{ fontWeight: isToday ? 'bold' : 'normal' }}>
                  {format(day, 'd')}
                </span>
                {taskCount > 0 && (
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: getTaskCountColor(taskCount),
                      position: 'absolute',
                      bottom: '2px'
                    }}
                    title={`${taskCount} 个任务`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#28a745' }}></div>
              <span>1-3个任务</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffc107' }}></div>
              <span>4-6个任务</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#dc3545' }}></div>
              <span>7+个任务</span>
            </div>
          </div>
          <p>点击日期查看该日的任务详情</p>
        </div>
      </div>
    </div>
  );
}

export default Calendar;
