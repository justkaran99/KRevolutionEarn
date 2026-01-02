import { BadgeDollarSign, ChevronLeft, LayoutDashboard, LogOut, Package, UserPen, Users, Wallet } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const sidebar = () => {
  const {logout } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const activeClass = "active-link without-child";
    useEffect(() => {
        if (isSidebarOpen) {
            document.body.classList.remove("sidebar-open");
        } else {
            document.body.classList.add("sidebar-open");
        }
    }, [isSidebarOpen]);
    const toggleSidebar = () => {
        setIsSidebarOpen((prev) => !prev);
    };
    const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };
    return (
        <>
            <div className={`side-menu ${isSidebarOpen ? "" : "grab-sidebar"}`}>
                <div className="logo-header">
                    <div className="brand-logo">
                        <img src="src\assets\img\logo.png" alt="" className="logo-white" />
                        <img src="src\assets\img\logo.png" alt="" className="logo-black" /> <span className="logo-text">KR Evolution</span>
                    </div>
                    <span id="sidebarDesktopBtnBack" onClick={toggleSidebar}>
                        <ChevronLeft />
                    </span>
                </div>
                <div className="pagelink-wrp">
                    <ul className="mn-list">
                        <li className="mn-th">
                            <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/dashboard">
                                <span className="icon-menu"><LayoutDashboard /> </span>
                                <span className="text-mn"> <span className="text-center">Dashboard</span></span>
                            </NavLink>
                        </li>
                        
                        <li className="mn-th">
                            <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/fun-zone">
                                <span className="icon-menu"><LayoutDashboard /> </span>
                                <span className="text-mn"> <span className="text-center">Fun Zone</span></span>
                            </NavLink>
                        </li>
                        <li className="mn-th">
                            <div className="">
                                <span className="icon-menu"><Users />  </span>
                                <span className="text-mn">My Info</span>
                            </div>
                            <ul className="inner-mn-th d-block">
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/profile">
                                        <span className="text-mn"> <span className="text-center">My Profile </span></span>
                                    </NavLink>
                                </li>
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/direct-team">
                                        <span className="text-mn"> <span className="text-center">Direct Team </span></span>
                                    </NavLink>
                                </li>
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/all-team">
                                        <span className="text-mn"> <span className="text-center">All Team </span></span>
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                        <li className="mn-th">
                            <div className="">
                                <span className="icon-menu"><Package /> </span>
                                <span className="text-mn">Package's</span>
                            </div>
                            <ul className="inner-mn-th d-block">
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/package-purchase">
                                        <span className="text-mn"> <span className="text-center">Package Purchase </span></span>
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                        <li className="mn-th">
                            <div className="">
                                <span className="icon-menu"><Wallet />  </span>
                                <span className="text-mn">Wallet's</span>
                            </div>
                            <ul className="inner-mn-th d-block">
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/deposit">
                                        <span className="text-mn"> <span className="text-center">Deposit Now</span></span>
                                    </NavLink>
                                </li>
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/ewallet-statement">
                                        <span className="text-mn"> <span className="text-center">E-Wallet Statement </span></span>
                                    </NavLink>
                                </li>
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/income-wallet-statement">
                                        <span className="text-mn"> <span className="text-center">Income Wallet Statement </span></span>
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                        <li className="mn-th">
                            <div className="">
                                <span className="icon-menu"><BadgeDollarSign /> </span>
                                <span className="text-mn">Incomes</span>
                            </div>
                            <ul className="inner-mn-th d-block">
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/direct-income">
                                        <span className="text-mn"> <span className="text-center">Direct Income </span></span>
                                    </NavLink>
                                </li>
                                <li className="inner-li">
                                    <NavLink className={({ isActive }) => isActive ? activeClass : "without-child"} to="/roi-level-income">
                                        <span className="text-mn"> <span className="text-center">Roi Level Income</span></span>
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                         <li className="mn-th">
                            <NavLink onClick={handleLogout} className="without-child">
                                <span className="icon-menu"><LogOut /> </span>
                                <span className="text-mn"> <span className="text-center">Logout</span></span>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default sidebar
