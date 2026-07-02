import {
  BaseToast,
  BaseToastProps,
  ErrorToast,
  InfoToast,
  ToastProps,
} from 'react-native-toast-message';
import { ms } from './metric';
import { Colors } from '../theme';

export const toastConfig = {
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={{
        borderWidth: 0,
        borderRadius: 4,
        boxShadow: '0px 0px 6px 0px rgba(0,0,0,0.1)',
        borderLeftColor: 'green',
        borderLeftWidth: 6,
        backgroundColor: '#f9f9f9',
      }}
      text2Style={{
        // fontWeight: "300",
        color: Colors.CyanDark,
        fontSize: ms(11),
      }}
      contentContainerStyle={{ borderWidth: 0 }}
      text1NumberOfLines={2}
    />
  ),
  error: (props: ToastProps) => (
    <ErrorToast
      {...props}
      // text1NumberOfLines={10}
      text2NumberOfLines={8}
      style={{
        borderWidth: 0,
        borderRadius: 4,
        boxShadow: '0px 0px 6px 0px rgba(0,0,0,0.1)',
        borderLeftColor: Colors.RED,
        borderLeftWidth: 6,
        backgroundColor: '#f9f9f9',
      }}
      text2Style={{
        // fontWeight: "300",
        color: Colors.Black,
        fontSize: ms(11),
      }}
    />
  ),
  info: (props: ToastProps) => (
    <InfoToast
      {...props}
      text1NumberOfLines={2}
      style={{
        borderColor: 'orange',
        borderLeftColor: 'orange',
        borderWidth: 2,
      }}
      contentContainerStyle={{ borderWidth: 0 }}
    />
  ),
};
