import { NativeStackScreenProps } from '@react-navigation/native-stack';

export enum Screens {
  Splash = 'Splash',
  Login = 'Login',
  SchemeList = 'SchemeList',
  SchemeDetails = 'SchemeDetails',
}

export type NavStackParams = {
  [Screens.Splash]: undefined;
  [Screens.Login]: undefined;
  [Screens.SchemeList]: undefined;
  [Screens.SchemeDetails]: { scheme_code: number };
};

export type AppNavigationProp<T extends keyof NavStackParams> =
  NativeStackScreenProps<NavStackParams, T>;
