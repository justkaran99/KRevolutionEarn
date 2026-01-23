import { useEffect,useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import { LockKeyhole, Mail } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  useEffect(() => {
    localStorage.removeItem('token');
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="login-7">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="form-section">
                <div className="logo">
                  <img src="src\assets\img\logo.png" alt="logo" />
                </div>
                <h3>Sign Into Your Account</h3>
                <div className="login-inner-form">
                  <form onSubmit={handleSubmit}>
                    <div className="form-group clearfix">
                      <div className="form-box">
                        <input name="email" type="email" className="form-control"
                          placeholder="Email Address" required
                          onChange={handleChange}
                          value={formData.email} />
                        <Mail className='form-icon' />
                      </div>
                    </div>
                    <div className="form-group clearfix">
                      <div className="form-box">
                        <input name="password" type="password" className="form-control"
                          autoComplete="off"
                          placeholder="Password" required
                          onChange={handleChange}
                          value={formData.password} />
                        <LockKeyhole className='form-icon' />
                      </div>
                    </div>
                    <div className="checkbox form-group clearfix">
                      <div className="form-check float-start">
                        <input className="form-check-input" type="checkbox" id="rememberme" />
                        <label className="form-check-label" htmlFor="rememberme">
                          Remember me
                        </label>
                      </div>
                      <a href="forgot-password-7.html" className="link-light float-end forgot-password">Forgot your password?</a>
                    </div>
                    <div className="form-group clearfix">
                      <button type="submit" disabled={loading}
                        className="btn btn-primary btn-lg btn-theme">
                        {loading ? 'Logging in...' : 'Login'}
                      </button>
                    </div>
                  </form>
                  {/* <div className="social-list">
                    <a href="#" className="facebook-bg me-2">
                      <i className="fa fa-facebook"></i>
                    </a>
                    <a href="#" className="twitter-bg me-2">
                      <i className="fa fa-twitter"></i>
                    </a>
                    <a href="#" className="google-bg me-2">
                      <i className="fa fa-google"></i>
                    </a>
                    <a href="#" className="linkedin-bg">
                      <i className="fa fa-linkedin"></i>
                    </a>
                  </div> */}
                </div>
                <p>Don't have an account?<Link to="/register"> Register here</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>

  );
};

export default Login;