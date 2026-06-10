import api from './api';

const authService = {
  login: async (email, password) => {
    try {
      // FakeStoreAPI uses username instead of email. 
      // For demo, we map email slightly or use 'mor_2314' (a valid fakestore user)
      const username = email.split('@')[0]; 
      
      const response = await api.post('/auth/login', {
        username: 'mor_2314', // Using a known valid user from FakeStoreAPI
        password: '83r5^_'
      });
      
      return {
        data: {
          token: response.data.token,
          user: { id: 1, name: 'John Doe', email: email }
        }
      };
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },
  register: async (userData) => {
    try {
      const response = await api.post('/users', userData);
      return {
        data: {
          token: 'mock-jwt-token',
          user: response.data
        }
      };
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  },
  getProfile: async () => {
    try {
      const response = await api.get('/users/1');
      return {
        data: response.data
      };
    } catch (error) {
      console.error("Fetch profile error:", error);
      throw error;
    }
  }
};

export default authService;
