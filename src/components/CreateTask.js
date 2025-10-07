import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format as formatDate } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';

function CreateTask() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createTask, teams } = useTasks();
  
  const [formData, setFormData] = useState({
    title: '',
    detail: '',
    deadline: formatDate(new Date(), 'yyyy-MM-dd'),
    priority: 'blue',
    repeatType: 'once',
    autoExtend: false,
    assigneeId: '',
    checklist: []
  });

  const [checklistItem, setChecklistItem] = useState('');

  const team = teams.find(t => t.id === teamId);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddChecklistItem = () => {
    if (checklistItem.trim()) {
      setFormData(prev => ({
        ...prev,
        checklist: [...prev.checklist, { content: checklistItem.trim(), done: false }]
      }));
      setChecklistItem('');
    }
  };

  const handleRemoveChecklistItem = (index) => {
    setFormData(prev => ({
      ...prev,
      checklist: prev.checklist.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const taskData = {
      ...formData,
      teamId,
      creatorId: user.id,
      assigneeId: formData.assigneeId || user.id,
      assigneeName: user.name,
      deadline: new Date(formData.deadline).toISOString()
    };

    createTask(taskData);
    navigate(`/team/${teamId}`);
  };


  return (
    <div className="container">
      <div className="header">
        <h1>创建新计划</h1>
        <button 
          className="btn btn-secondary"
          onClick={() => navigate(`/team/${teamId}`)}
        >
          返回
        </button>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>任务名称 *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="输入任务名称"
            />
          </div>

          <div className="form-group">
            <label>任务详情</label>
            <textarea
              name="detail"
              value={formData.detail}
              onChange={handleInputChange}
              placeholder="描述任务详情（可选）"
            />
          </div>

          <div className="form-group">
            <label>完成日期 *</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>优先级</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
            >
              <option value="red">🔥 最高优先（紧急且重要）</option>
              <option value="orange">⚡ 次高优先（重要但不紧急）</option>
              <option value="yellow">☀️ 一般优先（紧急但不重要）</option>
              <option value="blue">💧 最低优先（可延后）</option>
            </select>
          </div>

          <div className="form-group">
            <label>重复类型</label>
            <select
              name="repeatType"
              value={formData.repeatType}
              onChange={handleInputChange}
            >
              <option value="once">单次任务</option>
              <option value="daily">每日重复</option>
              <option value="weekly">每周重复</option>
              <option value="custom">自定义周期</option>
            </select>
          </div>

          {formData.repeatType === 'once' && (
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  name="autoExtend"
                  checked={formData.autoExtend}
                  onChange={handleInputChange}
                />
                自动顺延未完成任务（仅单次任务）
              </label>
            </div>
          )}

          <div className="form-group">
            <label>指派给</label>
            <select
              name="assigneeId"
              value={formData.assigneeId}
              onChange={handleInputChange}
            >
              <option value={user.id}>我自己</option>
              {team?.members?.map(memberId => (
                <option key={memberId} value={memberId}>
                  {memberId === user.id ? '我自己' : `成员 ${memberId}`}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>任务清单</label>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <input
                type="text"
                value={checklistItem}
                onChange={(e) => setChecklistItem(e.target.value)}
                placeholder="输入清单项目"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddChecklistItem())}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddChecklistItem}
              >
                添加
              </button>
            </div>
            
            {formData.checklist.length > 0 && (
              <div>
                {formData.checklist.map((item, index) => (
                  <div key={index} className="checklist-item">
                    <input type="checkbox" disabled />
                    <span style={{ flex: 1 }}>{item.content}</span>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleRemoveChecklistItem(index)}
                      style={{ padding: '4px 8px', fontSize: '12px' }}
                    >
                      删除
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
            <button type="submit" className="btn btn-primary">
              创建计划
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate(`/team/${teamId}`)}
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTask;
