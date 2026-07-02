import axios from 'axios';
import { BASE_URL } from '@env';
import Toast from 'react-native-toast-message';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  config => {
    return config;
  },
  error => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  response => {
    return response;
  },

  error => {
    // console.log(error);

    const status = error?.response?.status;

    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Something went wrong';

    // =========================
    // 500 - Server Error
    // =========================
    if (status === 500) {
      Toast.show({
        type: 'error',
        text1: '',
        text2: message,
      });
    }

    // =========================
    // Network Error
    // =========================
    else if (!error?.response) {
      Toast.show({
        type: 'error',
        text1: '',
        text2: 'Something went wrong.Please try again',
      });
    }

    // =========================
    // Other Errors
    // =========================
    else {
      Toast.show({
        type: 'error',
        text2: 'Something went wrong.Please try again',
      });
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
