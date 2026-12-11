import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

// 1. Get the IP address of the laptop running Expo
const debuggerHost = Constants.expoConfig?.hostUri;
const localhost = debuggerHost ? debuggerHost.split(':')[0] : 'localhost';

// 2. Construct the API URL dynamically
// If running on web, it uses localhost. If on phone, it uses the laptop's Wi-Fi IP.
const API_URL = `http://${localhost}:3000/api`;

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const setToken = async (token) => {
  if (token) await SecureStore.setItemAsync('token', token);
  else await SecureStore.deleteItemAsync('token');
};

export default api;