import { useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { Check, Copy, Eye, EyeOff, Globe, LockKeyhole, Mail, Smartphone, User, Users } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    sponsor: '',
    mobile: '',
    country: ''
  });
  const [otp, setOtp] = useState(['', '', '', '', '', '', '', '']);
  const [savedOtp, setSavedOtp] = useState('');
  const [countries, setCountries] = useState([]);
  const [root, setRoot] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const navigate = useNavigate();
  const { register, country, verifyOtp } = useAuth();
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [registrationData, setRegistrationData] = useState(null);
  const otpInputRefs = useRef([]);
  const hasLoaded = useRef(false);
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false
  });

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };
  localStorage.removeItem('token');
  localStorage.removeItem('TMDID');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refValue = params.get('ref');
    if (refValue) {
      setFormData(prev => ({ ...prev, sponsor: refValue }));
    }
  }, []);
  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;

    const loadCountries = async () => {
      try {
        const cached = localStorage.getItem('countries');
        if (cached) {
          console.log('Country from cache');
          setCountries(JSON.parse(cached));
          return;
        }
        const countriesData = await country();
        console.log('Countries from API:', countriesData);
        if (countriesData) {
          setCountries(countriesData);
          localStorage.setItem('countries', JSON.stringify(countriesData));
        } else {
          console.warn('No countries found');
          setCountries([]);
        }
      } catch (err) {
        console.error('Error loading countries:', err);
        setCountries([]);
      }
    };

    loadCountries();
  }, [country], [location.search]);


  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'mobile') {
      const numbersOnly = value.replace(/\D/g, '');
      setFormData(prev => ({
        ...prev,
        mobile: numbersOnly
      }));
    }
    else if (name === 'name') {
      const textOnly = value.replace(/[^a-zA-Z\s]/g, '');
      setFormData(prev => ({
        ...prev,
        name: textOnly
      }));
    }
    else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      setLoading(false);
      return;
    }
    try {
      const payload = {
        Name: formData.name,
        Email: formData.email,
        Password: formData.password,
        Sponsor: formData.sponsor,
        Mobile: formData.mobile,
        Country: formData.country
      };

      const result = await register(payload);

      if (result.data?.includes('success')) {
        let splitresult = result.data.split('^')
        setSavedOtp(splitresult[1]);
        setRegistrationData(payload);
        setShowOtpVerification(true);
      } else {
        const errorMessage = result.message || result.data || 'Something went wrong';
      }
    } catch (err) {
      const errorMessage = err.message || err.toString();
    } finally {
      setLoading(false);
    }
  };
  const handleVerifyOtp = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 8) {
      toast.error("Please enter complete 8-digit OTP");
      return;
    }
    setOtpLoading(true);
    try {
      const result = await verifyOtp({
        OTP: otpString
      });
      console.log('Register Page ')
      console.log(result)
      if (result.data?.includes('success')) {
        navigate('/login');
      }
    } catch (err) {
      toast.error(err.message || 'Verification failed');
    } finally {
      setOtpLoading(false);
    }
  };
  const goBackToRegistration = () => {
    setShowOtpVerification(false);
    setOtp(['', '', '', '', '', '', '', '']);
  };
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 7) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(savedOtp);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy OTP:', err);
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const otpDigits = pastedData.replace(/\D/g, '').split('').slice(0, 8);

    const newOtp = [...otp];
    otpDigits.forEach((digit, index) => {
      if (index < 8) {
        newOtp[index] = digit;
      }
    });

    setOtp(newOtp);

    // Focus on last input after paste
    if (otpDigits.length > 0) {
      const lastIndex = Math.min(otpDigits.length - 1, 5);
      otpInputRefs.current[lastIndex]?.focus();
    }
  };
  const textOnlyChange = (e) => {
    const value = e.target.value.replace(/[0-9]/g, '');
    setFormData({
      ...formData,
      name: value
    });
    const handleMobileChange = (e) => {
      const value = e.target.value.replace(/\D/g, '');
      setFormData({
        ...formData,
        mobile: value
      });
    };
  };
  return (
    <>
      <div className="login-7">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="form-section" style={{ maxWidth: '700px' }} >
                <div className="logo">
                  <img src="src\assets\img\logo.png" alt="logo" />
                </div>
                {!showOtpVerification ? (
                  <div>
                    <h3>Create An Cccount</h3>
                    <div className="login-inner-form">
                      <form onSubmit={handleSubmit}>
                        <div className='row'>
                          <div className="col-md-12 form-group clearfix">
                            <div className="form-box">
                              <input name="sponsor" type="text"
                                className="form-control" placeholder="Sponsor Optional"
                                aria-label="Sponsor"
                                value={formData.sponsor}
                                onChange={handleChange}
                                disabled={!!formData.sponsor}
                              />
                              <Users className='form-icon' />
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <input name="name" type="text"
                                className="form-control" placeholder="Full Name"
                                aria-label="Full Name" required
                                value={formData.name}
                                onChange={handleChange}
                              />
                              <User className='form-icon' />
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <input name="email" type="email" className="form-control"
                                placeholder="Email Address" aria-label="Email Address"
                                value={formData.email} required
                                onChange={handleChange}
                              />
                              <Mail className='form-icon' />
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <select name='country' className="form-control" value={formData.country} required
                                onChange={handleChange}
                              >
                                <option value="">-- Select country --</option>
                                {countries.map((c) => (
                                  <option key={c.CID} value={c.CID}>
                                    {c.COUNTRYNAME} (+{c.ISDCODE})
                                  </option>
                                ))}
                              </select>
                              <Globe className='form-icon' />
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <input name="mobile" type="text" className="form-control"
                                placeholder="Mobile" aria-label="Mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                required
                                maxLength={10}
                              />
                              <Smartphone className='form-icon' />
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <input name="password" type={showPassword.password ? "text" : "password"}
                                className="form-control" autoComplete="off"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                              />
                              <LockKeyhole className='form-icon' />
                              <button
                                type="button"
                                className="position-absolute border-0 bg-transparent"
                                style={{ right: '0', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                                onClick={() => togglePasswordVisibility('password')}
                              >
                                {showPassword.password ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                            </div>
                          </div>
                          <div className="col-md-6 form-group clearfix">
                            <div className="form-box">
                              <input name="confirmPassword" type={showPassword.confirmPassword ? "text" : "password"}
                                className="form-control" autoComplete="off"
                                placeholder="Confirm Password" aria-label="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                              />
                              <LockKeyhole className='form-icon' />
                              <button
                                type="button"
                                className="position-absolute border-0 bg-transparent"
                                style={{ right: '0', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                                onClick={() => togglePasswordVisibility('confirmPassword')}
                              >
                                {showPassword.confirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>

                            </div>
                          </div>
                        </div>
                        <div className="form-group checkbox clearfix">
                          <div className="clearfix float-start">
                            <div className="form-check">
                              <input className="form-check-input" type="checkbox" required id='rememberme' />
                              <label className="form-check-label" htmlFor="rememberme">
                                I agree to the terms of service
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="form-group clearfix">
                          <button type="submit" disabled={loading}
                            className="btn btn-primary btn-lg btn-theme">
                            {loading ? 'Register...' : 'Register'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3>Verify Your Email</h3>
                    <div className="login-inner-form">
                      <div className="text-center mb-4">
                        <p>We've sent a 6-digit verification code to:</p>
                        <div className="d-flex justify-content-center align-items-center gap-3 ">
                          <div className="otp-display fs-2 fw-bold text-primary">
                            {savedOtp}
                          </div>
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            onClick={copyToClipboard}
                            title="Copy OTP"
                          >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Enter Verification Code</label>
                        <div className="otp-container d-flex justify-content-between mb-3">
                          {otp.map((digit, index) => (
                            <input
                              key={index}
                              ref={(el) => (otpInputRefs.current[index] = el)}
                              type="text"
                              maxLength="1"
                              className="form-control otp-input text-center mx-1"
                              value={digit}
                              onChange={(e) => handleOtpChange(index, e.target.value)}
                              onKeyDown={(e) => handleOtpKeyDown(index, e)}
                              onPaste={index === 0 ? handlePaste : undefined}
                              style={{ width: '50px', height: '50px', fontSize: '18px' }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="form-group clearfix">
                        <button
                          onClick={handleVerifyOtp}
                          disabled={otpLoading}
                          className="btn btn-primary btn-lg btn-theme w-100 mb-3"
                        >
                          {otpLoading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <div className="text-center">
                          {/* <p>
                          Didn't receive the code?{' '}
                          {resendTimer > 0 ? (
                            <span>Resend in {resendTimer}s</span>
                          ) : (
                            <button 
                              type="button" 
                              className="btn btn-link p-0"
                              onClick={handleResendOtp}
                            >
                              Resend OTP
                            </button>
                          )}
                        </p> */}

                          <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={goBackToRegistration}
                          >
                            Back to Registration
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {!showOtpVerification && (
                  <p>Already a member?<Link to="/login"> Login here</Link></p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Register;