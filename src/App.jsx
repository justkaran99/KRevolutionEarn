import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';

import AuthLayout from './components/layout/AuthLayout';
import Login from './components/auth/Login';
import Register from './components/auth/Register';

import GlobalLayout from './components/layout/GlobalLayout';
import Dashboard from './components/pages/Dashboard';
import Profile from './components/pages/Profile';
import PrivateRoute from './utils/PrivateRoute';
import EwalletStatement from './components/pages/EwalletStatement';

import "bootstrap/dist/css/bootstrap.min.css";
import "../src/assets/css/style.css";
import "../src/assets/css/sidebar.css";
import "../src/assets/css/kr.css";
import "../src/assets/css/table-input.css";
import Deposit from './components/pages/Deposit';
import PackagePurchase from './components/pages/PackagePurchase';
import BonusWalletStatement from './components/pages/BonusWalletStatement';
import DirectTeam from './components/pages/DirectTeam';
import AllTeam from './components/pages/AllTeam';
import DirectIncome from './components/pages/DirectIncome';
import ROILevelIncome from './components/pages/ROILevelIncome';
import FunZone from './components/pages/FunZone';




function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            <Route element={
                <PrivateRoute>
                  <GlobalLayout />
                </PrivateRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/fun-zone" element={<FunZone />} />
              <Route path="/ewallet-statement" element={<EwalletStatement />} />
              <Route path="/deposit" element={<Deposit />} />
              <Route path="/package-purchase" element={<PackagePurchase />} />
              <Route path="/income-wallet-statement" element={<BonusWalletStatement />} />
              <Route path="/direct-team" element={<DirectTeam />} />
              <Route path="/all-team" element={<AllTeam />} />
              <Route path="/direct-income" element={<DirectIncome />} />
              <Route path="/roi-level-income" element={<ROILevelIncome />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}

export default App;
