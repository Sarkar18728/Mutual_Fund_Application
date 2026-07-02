import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors } from '../../theme/Colors';
import { SafeAreaProvider } from 'react-native-safe-area-context';

interface loaderProps {
  visible?: boolean;
}

const Loader = (props: loaderProps) => {
  const { visible = true } = props;

  return visible ? (
    <SafeAreaProvider style={styles.container}>
      <ActivityIndicator color={Colors.White} size={'large'} />
    </SafeAreaProvider>
  ) : null;
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 2000,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
