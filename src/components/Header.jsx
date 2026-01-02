import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { ShieldUser } from 'lucide-react';


const Header = () => {
  const { currentUser,logout } = useAuth();
  const [profile, setProfile] = useState({
      Username: "", Profile: "", Name: "", Email: "", Mobile: "", SponsorUsername: "", SponsorName: "",
      JoiningDate: "", DateOfActivation: "", Investment: 0
    });
    useEffect(() => {
        if (currentUser?.TMDID) {
          fetchDashboard(currentUser.TMDID);
        }
      }, [currentUser]);
    
      const fetchDashboard = async (TMDID) => {
        try {
          const result = await authService.Dashboard({ TMDID });
          if (result.status && result.DashboardCards?.length > 0) {
            setProfile(result.ProfileDetail[0]);
          }
        } catch (error) {
          console.error('Dashboard error:', error);
        }
      };
  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };
  return (
    <>
      <header className="header">
        <button type="button" title="Menu" className="app-header-mobile burger-button content-menu d-lg-none d-block">
          <span className="burger-bar burger-bar--1"></span>
          <span className="burger-bar burger-bar--2"></span>
          <span className="burger-bar burger-bar--3"></span>
        </button>
        <div className="dropdown-mob">
          <span className="dropdown-mob-close" id="userInfoBtnClose">
            <i className="fa-solid fa-xmark"></i>
          </span>
          <div className="dropdown-mob-new">
            <div className="usr-nme-cont-Rank-name rank-r-boreder">
              <div className="rank_row">
                <span>
                  <ShieldUser className='rank_row_img' />
                </span>
                <div>
                  <p className="rank-text">{profile.Name}</p>
                  <p className="RankName">{profile.Username}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button onClick={handleLogout} className='ms-3 btn btn-sm btn-danger'>Logout</button>
      </header>
    </>
  );
};

export default Header;