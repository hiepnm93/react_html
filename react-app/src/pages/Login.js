import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    navigate('/danh-sach-aff');
  };

  return (
    <div className="login-container">
      <div className="navbar navbar-inverse bgBlueKT">
        <div className="navbar-header">
          <a className="navbar-brand" href="/">
            <span className="textWhite font20">Dashboard</span>
          </a>
        </div>
      </div>

      <div className="page-container">
        <div className="page-content">
          <div className="content-wrapper">
            <div className="content">
              <form onSubmit={handleSubmit}>
                <div className="panel panel-body login-form">
                  <div className="text-center">
                    <div className="icon-object border-slate-300 text-slate-300">
                      <i className="icon-reading"></i>
                    </div>
                    <h5 className="content-group">Đăng nhập dashboard</h5>
                  </div>
                  <div className="form-group has-feedback has-feedback-left">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                    <div className="form-control-feedback">
                      <i className="icon-user text-muted"></i>
                    </div>
                  </div>
                  <div className="form-group has-feedback has-feedback-left">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className="form-control-feedback">
                      <i className="icon-lock2 text-muted"></i>
                    </div>
                  </div>
                  <div className="text-right marginB10">
                    <a href="/quen-mat-khau">Quên mật khẩu?</a>
                  </div>
                  <div className="form-group">
                    <button type="submit" className="btn btn-primary btn-block">
                      Đăng nhập <i className="icon-arrow-right14 position-right"></i>
                    </button>
                  </div>
                  <div className="content-divider text-muted form-group">
                    <span>Bạn chưa có tài khoản?</span>
                  </div>
                  <div className="form-group">
                    <button type="button" className="btn btn-default btn-block">
                      Đăng ký ngay
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
