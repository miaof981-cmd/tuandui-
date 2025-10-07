import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';

function TeamList() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const { user } = useAuth();
  const { teams, createTeam } = useTasks();
  const navigate = useNavigate();

  const handleCreateTeam = (e) => {
    e.preventDefault();
    const newTeam = createTeam({
      name: teamName,
      inviteCode: inviteCode || generateInviteCode(),
      creatorId: user.id,
      members: [user.id]
    });
    
    setTeamName('');
    setInviteCode('');
    setShowCreateForm(false);
    navigate(`/team/${newTeam.id}`);
  };

  const generateInviteCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleJoinTeam = (e) => {
    e.preventDefault();
    const team = teams.find(t => t.inviteCode === inviteCode);
    if (team) {
      navigate(`/team/${team.id}`);
    } else {
      alert('邀请码无效');
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>我的团队</h1>
        <div className="header-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setShowCreateForm(true)}
          >
            创建团队
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setShowCreateForm('join')}
          >
            加入团队
          </button>
        </div>
      </div>

      {showCreateForm === true && (
        <div className="card">
          <h3>创建新团队</h3>
          <form onSubmit={handleCreateTeam}>
            <div className="form-group">
              <label>团队名称</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>邀请码（可选，留空自动生成）</label>
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="如：ABC123"
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">创建</button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowCreateForm(false)}
              >
                取消
              </button>
            </div>
          </form>
        </div>
      )}

      {showCreateForm === 'join' && (
        <div className="card">
          <h3>加入团队</h3>
          <form onSubmit={handleJoinTeam}>
            <div className="form-group">
              <label>邀请码</label>
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="输入团队邀请码"
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">加入</button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowCreateForm(false)}
              >
                取消
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="team-list">
        {teams.map(team => (
          <div 
            key={team.id} 
            className="card team-card"
            onClick={() => navigate(`/team/${team.id}`)}
          >
            <h3>{team.name}</h3>
            <p style={{ color: '#666', marginTop: '10px' }}>
              邀请码: {team.inviteCode}
            </p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              成员数: {team.members?.length || 1}
            </p>
          </div>
        ))}
      </div>

      {teams.length === 0 && !showCreateForm && (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <h3>还没有团队</h3>
          <p style={{ color: '#666', margin: '15px 0' }}>
            创建一个新团队或加入现有团队开始协作
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => setShowCreateForm(true)}
          >
            创建第一个团队
          </button>
        </div>
      )}
    </div>
  );
}

export default TeamList;
