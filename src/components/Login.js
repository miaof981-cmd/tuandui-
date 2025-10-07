import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';

function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const { addUser } = useTasks();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // 简单登录逻辑
      const user = { id: Date.now().toString(), name, email };
      login(user);
      navigate('/teams');
    } else {
      // 注册新用户
      const newUser = addUser({ name, email });
      login(newUser);
      navigate('/teams');
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '400px', margin: '100px auto' }}>
        <div className="card">
          <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
            {isLogin ? '登录' : '注册'}
          </h1>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>邮箱</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '15px' }}>
              {isLogin ? '登录' : '注册'}
            </button>
          </form>
          
          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsLogin(!isLogin)}
              style={{ background: 'none', color: '#007bff', border: 'none', textDecoration: 'underline' }}
            >
              {isLogin ? '没有账号？点击注册' : '已有账号？点击登录'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
