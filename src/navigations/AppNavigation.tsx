import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
import { NavStackParams, Screens } from './appNavigation.type';
import { LoginScreen, SchemeDetails, SchemeList, Splash } from '../screens';
import { navigationRef } from './RootNavigation';
import { StatusBar } from 'react-native';
import { Colors } from '../theme';

const Stack = createNativeStackNavigator<NavStackParams>();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
};

const AppNavigation = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar barStyle={'dark-content'} backgroundColor={Colors.White} />
      <Stack.Navigator screenOptions={screenOptions}>
        <Stack.Screen name={Screens.Splash} component={Splash} />
        <Stack.Screen name={Screens.Login} component={LoginScreen} />
        <Stack.Screen name={Screens.SchemeList} component={SchemeList} />
        <Stack.Screen name={Screens.SchemeDetails} component={SchemeDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;
