import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { CalendarDays, CircleDollarSign, CircleUser, ShieldUser, Users, BadgeDollarSign, TrendingUp, Wallet, Gift, Landmark } from 'lucide-react';
import CircleCapping from '../CircleCapping';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [referLine, setReferLine] = useState("");
  const [dashboardData, setDashboardData] = useState(null);
  const [walletData, setWalletData] = useState({
    Ewallet: 0,
    BonusWallet: 0
  });
  const [profile, setProfile] = useState({
    Username: "", Profile: "", Name: "", Email: "", Mobile: "", SponsorUsername: "", SponsorName: "",
    JoiningDate: "", DateOfActivation: "", Investment: 0
  });
  const [withdrawal, setWithdrawal] = useState({
    RequestedWithdrawal: 0, PaidWithdrawal: 0, RejectedWithdrawal: 0, RequestedWithdrawalCount: 0,
    PaidWithdrawalCount: 0, RejectedWithdrawalCount: 0
  });

  const [copied, setCopied] = useState(false);
  const referralLink = referLine;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (currentUser?.TMDID) {
      fetchDashboard(currentUser.TMDID);
    }
  }, [currentUser]);

  const fetchDashboard = async (TMDID) => {
    try {
      const result = await authService.Dashboard({ TMDID });
      if (result.status && result.DashboardCards?.length > 0) {
        setDashboardData(result.DashboardCards[0]);
        setWalletData(result.WalletBalance[0]);
        setProfile(result.ProfileDetail[0]);
        setWithdrawal(result.WithdrawalDetail[0]);
        setReferLine("http://localhost:5173/register?ref=" + result.ProfileDetail[0].Username);
      }
    } catch (error) {
      console.error('Dashboard error:', error);
    }
  };



  return (
    <>
      <div>
        <h1>Dashboard</h1>
      </div>
      <div>
        {dashboardData ? (
          <div className='stats-grid-layout'>
            {Object.entries(dashboardData).map(([key, value], index) => {
              const cardConfig = {
                directBusiness: {
                  gradient: 'linear-gradient(135deg, #16b4e6 0%, #0891b2 100%)',
                  color: '#16b4e6',
                  Icon: TrendingUp
                },
                investment: {
                  gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                  color: '#8b5cf6',
                  Icon: Wallet
                },
                directIncome: {
                  gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#10b981',
                  Icon: BadgeDollarSign
                },
                directMember: {
                  gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: '#f59e0b',
                  Icon: Users
                },
                welcomeBonus: {
                  gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                  color: '#ec4899',
                  Icon: Gift
                },
                totalWithdrawal: {
                  gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                  color: '#6366f1',
                  Icon: Landmark
                }
              };

              const config = cardConfig[key]
              const IconComponent = config?.Icon || BadgeDollarSign;

              return (
                <div
                  key={key}
                  className="stat-card-wrapper"
                  style={{
                    '--card-gradient': config?.gradient || 'linear-gradient(135deg, #16b4e6 0%, #0891b2 100%)',
                    '--card-color': config?.color || '#16b4e6'
                  }}
                >
                  <div className="stat-card-header">
                    <div className="stat-icon-circle">
                      <IconComponent className="stat-icon-svg" />
                    </div>
                    <div className="stat-badge-indicator"></div>
                  </div>

                  <div className="stat-value-display">{value}</div>
                  <div className="stat-label-text">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>

                  <div className="stat-mini-bar"></div>
                  <div className="stat-decorative-circle"></div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="stats-grid-layout">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="stat-card-wrapper skeleton-loading">
                <div className="stat-card-header">
                  <div className="stat-icon-circle shimmer" />
                  <div className="stat-badge-indicator shimmer" />
                </div>
                <div className="stat-value-display shimmer" style={{ width: '120px', height: '56px', borderRadius: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)' }} />
                <div className="stat-label-text shimmer" style={{ width: '160px', height: '20px', borderRadius: '4px', marginTop: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)' }} />
                <div className="stat-mini-bar shimmer" style={{ marginTop: '24px' }} />
              </div>
            ))}
          </div>
        )}
      </div>
       <div style={{ display: "flex", gap: 24, alignItems: "center", padding: 24 }}>
      <CircleCapping current={40} limit={100} title="ROI Capping 3X" />
    </div>
      <div className="dashboard-wrapper">
        <div className="dashboard-content">
          <div className="section-spacing">
            <div className="balance-main-card">
              <div className="balance-header">
                <div className="balance-icon-wrapper">
                  <svg className="icon-svg" viewBox="0 0 24 24" stroke="white">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                  </svg>
                </div>
                <h2 className="balance-title text-white">Wallet Balance</h2>
              </div>

              <div className="balance-grid">
                <div className="balance-item">
                  <p className="balance-label text-white">E-Wallet</p>
                  <p className="balance-amount text-white">${walletData?.Ewallet?.toFixed(2)}</p>
                </div>

                <div className="balance-item">
                  <p className="balance-label text-white">Income Wallet</p>
                  <p className="balance-amount text-white">${walletData?.BonusWallet?.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="section-spacing">
            <div className="profile-main-card">
              <div className="profile-header">
                <div className="profile-icon-wrapper">
                  <svg className="icon-svg" viewBox="0 0 24 24" stroke="white">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h2 className="profile-title">User Profile</h2>
              </div>

              <div className="profile-grid">
                <div className="profile-details-column">
                  <div className="profile-info-item">
                    <Users className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Sponsor</p>
                      <p className="profile-info-value">{profile.SponsorUsername}</p>
                    </div>
                  </div>

                  <div className="profile-info-item">
                    <CircleUser className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Username</p>
                      <p className="profile-info-value">{profile.Username}</p>
                    </div>
                  </div>

                  <div className="profile-info-item">
                    <ShieldUser className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Full Name</p>
                      <p className="profile-info-value">{profile.Name}</p>
                    </div>
                  </div>
                </div>

                <div className="profile-details-column">
                  <div className="profile-info-item">
                    <CircleDollarSign className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Total Investment</p>
                      <p className="profile-info-value">${profile.Investment}</p>
                    </div>
                  </div>

                  <div className="profile-info-item">
                    <CalendarDays className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Joining Date</p>
                      <p className="profile-info-value">{profile.JoiningDate}</p>
                    </div>
                  </div>

                  <div className="profile-info-item">
                    <CalendarDays className='profile-icon icon-green' />
                    <div className="profile-info-content">
                      <p className="profile-info-label">Activation Date</p>
                      <p className="profile-info-value">{profile.DateOfActivation}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Referral Link */}
              <div className="referral-section">
                <div className="referral-header">
                  <svg className="referral-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <p className="referral-label">Your Referral Link</p>
                </div>
                <div className="referral-input-group">
                  <input
                    type="text"
                    value={referLine}
                    readOnly
                    className="referral-input"
                  />
                  <button onClick={handleCopy} className="copy-ref-button">
                    {copied ? (
                      <>
                        <svg className="copy-icon" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                      </>
                    ) : (
                      <>
                        <svg className="copy-icon" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="section-spacing">
            <div className="withdrawal-main-card">
              <div className="withdrawal-header">
                <div className="withdrawal-icon-wrapper">
                  <svg className="icon-svg" viewBox="0 0 24 24" stroke="white">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
                <h2 className="withdrawal-title">Withdrawal Overview</h2>
              </div>
              <div className="withdrawal-grid">
                <div className="withdrawal-status-card status-requested">
                  <div className="status-header">
                    <p className="status-label label-requested">Requested</p>
                    <div className="status-indicator indicator-requested"></div>
                  </div>
                  <p className="status-amount amount-requested">${withdrawal.RequestedWithdrawal}</p>
                  <p className="status-description desc-requested">{withdrawal.RequestedWithdrawalCount} pending requests</p>
                </div>
                <div className="withdrawal-status-card status-paid">
                  <div className="status-header">
                    <p className="status-label label-paid">Paid</p>
                    <div className="status-indicator indicator-paid"></div>
                  </div>
                  <p className="status-amount amount-paid">${withdrawal.PaidWithdrawal}</p>
                  <p className="status-description desc-paid">{withdrawal.PaidWithdrawalCount} completed</p>
                </div>
                <div className="withdrawal-status-card status-rejected">
                  <div className="status-header">
                    <p className="status-label label-rejected">Rejected</p>
                    <div className="status-indicator indicator-rejected"></div>
                  </div>
                  <p className="status-amount amount-rejected">${withdrawal.RejectedWithdrawal}</p>
                  <p className="status-description desc-rejected">{withdrawal.RejectedWithdrawalCount} rejected</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
