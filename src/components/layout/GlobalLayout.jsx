import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';
import Sidebar from '../sidebar';
// import "../../App.css"; 
// import '../../assets/css/sidebar.css'


const GlobalLayout = () => {
  return (
    <>
      <div className=''>
        <Sidebar />
        <Header />
        <div className='main right-content'>
          <Outlet />
        </div>
        {/* <Footer /> */}
      </div>
    </>
  );
};

export default GlobalLayout;
