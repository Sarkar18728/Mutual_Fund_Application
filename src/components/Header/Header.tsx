import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { goBack, navigateAndReset } from '../../navigations/RootNavigation';
import { ms } from '../../utils/metric';
import { Colors, Icons } from '../../theme';
import * as Keychain from 'react-native-keychain';
import { Screens } from '../../navigations/appNavigation.type';
import { CustomText } from '../CustomText/CustomText';
interface HeaderProps {
  title: string;
  showBack?: boolean;
}

const Header = ({ title, showBack = false }: HeaderProps) => {
  const onBackPress = () => {
    goBack();
  };

  const onLogoutSuccess = useCallback(async () => {
    await Keychain.resetGenericPassword();
    navigateAndReset({
      index: 0,
      routes: [{ name: Screens.Login }],
    });
  }, []);
  const onLogoutPress = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Log out',
        onPress: onLogoutSuccess,
      },
    ]);
  };
  return (
    <View style={styles.container}>
      {/* Left */}
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity onPress={onBackPress}>
            <Image source={Icons.backarrow} style={styles.backArrow} />
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      {/* Center */}
      <View style={styles.center}>
        <CustomText numberOfLines={1} style={styles.title}>
          {title}
        </CustomText>
      </View>

      {/* Right */}
      <View style={styles.right}>
        <TouchableOpacity onPress={onLogoutPress}>
          <CustomText style={styles.logout}>Logout</CustomText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    height: ms(55),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  left: {
    width: ms(50),
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backArrow: {
    height: ms(18),
    width: ms(18),
    resizeMode: 'contain',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  right: {
    width: ms(65),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  back: {
    fontSize: ms(22),
    color: '#111',
  },

  title: {
    fontSize: ms(18),
    fontWeight: '600',
    color: '#111',
  },

  logout: {
    fontSize: ms(14),
    fontWeight: '600',
    color: Colors.RED,
  },
});
