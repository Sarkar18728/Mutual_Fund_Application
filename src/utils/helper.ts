import NetInfo from '@react-native-community/netinfo';
import { Dimensions } from 'react-native';
import Toast from 'react-native-toast-message';

export const screenHeight = Dimensions.get('window').height;

export const screenWidth = Dimensions.get('window').width;

export function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve as () => void, ms));
}

export const isNetworkConnected = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();
  return state.isConnected ?? false;
};

export const showNoInternetToast = () => {
  Toast.show({
    type: 'error',
    text1: 'No Internet',
    text2: 'Please check your connection and try again.',
  });
};

export const validateForm = (email: string, password: string) => {
  if (!email.trim()) {
    Toast.show({
      type: 'error',
      text1: '',
      text2: 'Email is required',
    });
    return false;
  }

  const emailRegex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!emailRegex.test(email.trim())) {
    Toast.show({
      type: 'error',
      text1: '',
      text2: 'Enter a valid email address',
    });
    return false;
  }

  if (!password.trim()) {
    Toast.show({
      type: 'error',
      text1: '',
      text2: 'Password is required',
    });
    return false;
  }

  return true;
};
