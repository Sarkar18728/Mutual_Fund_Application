import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../theme';
import { ms } from '../../utils/metric';
import { navigateAndReset } from '../../navigations/RootNavigation';
import { Screens } from '../../navigations/appNavigation.type';
import * as Keychain from 'react-native-keychain';
import { CustomText } from '../../components/CustomText/CustomText';

const Splash = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      initializeApp();
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const initializeApp = async () => {
    const token = await Keychain.getGenericPassword();

    if (token) {
      navigateAndReset({
        index: 0,
        routes: [{ name: Screens.SchemeList }],
      });
    } else {
      navigateAndReset({
        index: 0,
        routes: [{ name: Screens.Login }],
      });
    }
  };

  return (
    <SafeAreaView style={styles.constainer}>
      <CustomText style={styles.title}>Mutual Fund App</CustomText>
    </SafeAreaView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  constainer: {
    flex: 1,
    backgroundColor: Colors.CyanDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: ms(26),
    color: Colors.White,
    fontWeight: '700',
  },
});
