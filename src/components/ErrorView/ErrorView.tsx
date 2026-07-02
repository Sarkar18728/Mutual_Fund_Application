import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { ms, mvs } from '../../utils/metric';
import { Colors, Icons } from '../../theme';
import { Button } from '../Button/Button';
import { CustomText } from '../CustomText/CustomText';

type ErrorViewProps = {
  message: string;
  onRetry: () => void;
};

const ErrorView = ({ message, onRetry }: ErrorViewProps) => {
  return (
    <View style={styles.container}>
      <Image
        source={Icons.warningsign}
        resizeMode="contain"
        style={styles.icon}
      />
      <CustomText style={styles.message}>{message}</CustomText>
      <Button
        title="Retry"
        onPress={onRetry}
        buttonContainerStyle={styles.button}
        titleStyle={styles.buttonText}
      />
    </View>
  );
};

export default ErrorView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  icon: {
    height: ms(64),
    width: ms(64),
    marginBottom: mvs(12),
  },
  message: {
    fontSize: ms(15),
    fontWeight: '600',
    color: Colors.Black,
    marginBottom: mvs(12),
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: ms(8),
    width: 'auto',
    height: 'auto',
    marginTop: mvs(5),
  },
  buttonText: {
    color: Colors.White,
    fontSize: ms(13),
    fontWeight: '600',
  },
});
