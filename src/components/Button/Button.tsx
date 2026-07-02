import React, { JSX } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  Text,
} from 'react-native';
import { ms, mvs } from '../../utils/metric';
import { Colors } from '../../theme';
import { CustomText } from '../CustomText/CustomText';

interface ButtonProps extends TouchableOpacityProps {
  buttonContainerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  title?: string;
  onPress?: () => void;
}

export const Button = React.memo((props: ButtonProps) => {
  const { title, titleStyle, buttonContainerStyle } = props;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.buttonContainer, buttonContainerStyle]}
      {...props}
    >
      <CustomText style={[styles.title, titleStyle]}>{title}</CustomText>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.BLUE,
    borderRadius: ms(10),
    height: ms(50),
    width: '100%',
    marginTop: mvs(20),
  },
  titleContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'center',
    width: '100%',
    columnGap: ms(8),
  },
  title: {
    color: Colors.White,
    fontSize: ms(15),
  },
});
