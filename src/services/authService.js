import api from './api';

export const authService = {
  async getCountry() {
    try {
      const response = await api.get(`/get-country-list`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async getToken(username, password, type = 1) {
    try {
      const response = await api.get(`/gettoken?username=${username}&password=${password}&type=${type}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  async login(email, password) {
    try {
      const response = await api.post('/login', {
        Email: email,
        Password: password
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async register(userData) {
    try {
      const response = await api.post('/register', {
        Name: userData.Name,
        Email: userData.Email,
        Password: userData.Password,
        Sponsor: userData.Sponsor,
        Mobile: userData.Mobile,
        Country: userData.Country
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async validateKey(key, password) {
    try {
      const response = await api.get(`/gettoken?username=${key}&password=${password}&type=3`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async Dashboard(userData) {
    try {
      const response = await api.get(`/dashboard?TMDID=${userData.TMDID}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async updateProfile(userData) {
    try {
      const response = await api.post('/update-profile', {
        TMDID: userData.TMDID,
        Name: userData.Name,
        Email: userData.Email,
        Mobile: userData.Mobile
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async Deposit(userData) {
    try {
      const response = await api.post('/usdt-deposit', {
        TMDID: userData.TMDID,
        AMOUNT: userData.Amount,
        METHOD: userData.PaymentMethod
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async DepositHsitory(userData) {
    try {
      const response = await api.get(`/deposit-history?TMDID=${userData.TMDID}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async verifyOtp(otpData) {
    try {
      const response = await api.post('/verify-otp', {
        OTP: otpData.OTP
      });
      console.log('Auth Service' + response.data)
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async EwalletStatement(userData) {
    try {
      const response = await api.post(`/ewallet-statement`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async GetPackages() {
    try {
      const response = await api.get(`/get-packages`);
      return response.data;
    } catch (error) {
      throw error.response || error;
    }
  },
  async PurchasePackages(userData) {
    try {
      const response = await api.post(`/purchase-package`, userData);
      return response.data;
    } catch (error) {
      throw error.response || error;
    }
  },
  async PurchaseHsitory(userData) {
    try {
      const response = await api.get(`/purchase-history?TMDID=${userData.TMDID}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async BonusWalletStatement(data) {
    try {
      const response = await api.post(`/income-wallet-statement`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async DirectTeam(data) {
    try {
      const response = await api.post(`/get-direct-team`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async AllTeam(data) {
    try {
      const response = await api.post(`/get-all-team`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async GetDirectIncoem(data) {
    try {
      const response = await api.post(`/get-direct-income`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  async GetRoiLevelIncome(data) {
    try {
      const response = await api.post(`/get-roi-level-income`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },



};

export default authService;