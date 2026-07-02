import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ms, mvs } from '../../utils/metric';
import { Colors } from '../../theme';
import { CustomTextInput } from '../../components/TextInput/CustomTextInput';
import {
  delay,
  isNetworkConnected,
  showNoInternetToast,
  validateForm,
} from '../../utils/helper';
import * as Keychain from 'react-native-keychain';
import { navigate } from '../../navigations/RootNavigation';
import { Screens } from '../../navigations/appNavigation.type';
import Loader from '../../components/Loaders/Loader';
import Toast from 'react-native-toast-message';
import { Button } from '../../components/Button/Button';
import { CustomText } from '../../components/CustomText/CustomText';

const LoginScreen = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState<boolean>(false);

  const onLogin = async () => {
    const connected = await isNetworkConnected();

    if (!connected) {
      showNoInternetToast();
      return;
    }

    if (!validateForm(email, password)) {
      return;
    }

    try {
      setLoading(true);

      await delay(3000);
      const accessToken = '1234';

      await Keychain.setGenericPassword('token', accessToken);

      Toast.show({
        type: 'success',
        text2: 'Logged in successfully',
      });
      setLoading(false);
      navigate(Screens.SchemeList);
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'error',
        text2: 'Something went wrong',
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader visible={loading} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <CustomText style={styles.title}>Welcome Back</CustomText>

          <CustomText style={styles.subtitle}>
            Sign in to continue to your account
          </CustomText>

          <View style={styles.form}>
            <CustomText style={styles.label}>Email</CustomText>

            <CustomTextInput
              placeholder="Enter your email"
              placeholderTextColor={Colors.PLACEHOLDERCOLOR}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <CustomText style={[styles.label, { marginTop: 18 }]}>
              Password
            </CustomText>
            <CustomTextInput
              placeholder="Enter your password"
              placeholderTextColor={Colors.PLACEHOLDERCOLOR}
              secureTextEntry={secureText}
              value={password}
              onChangeText={setPassword}
              isRightIconVisible
              secureText={secureText ? 'Show' : 'Hide'}
              onPressSecure={() => setSecureText(prev => !prev)}
              containerstyle={styles.passwordContainer}
            />
            <Button
              title="Login"
              onPress={onLogin}
              buttonContainerStyle={styles.loginButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.White,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: ms(25),
    paddingVertical: ms(20),
  },

  title: {
    fontSize: ms(28),
    fontWeight: '700',
    color: Colors.Black,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: ms(14),
    color: Colors.DARKGRAY,
    marginTop: mvs(6),
    marginBottom: mvs(25),
    textAlign: 'center',
  },

  form: {
    // backgroundColor: Colors.White,
    // borderRadius: ms(20),
    // padding: ms(20),
    // boxShadow: '0px 6px 20px rgba(0,0,0,0.15)',
  },

  label: {
    fontSize: ms(13),
    fontWeight: '600',
    color: Colors.CyanDark,
    marginBottom: mvs(6),
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  loginButton: {
    marginTop: mvs(25),
  },

  loginText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
