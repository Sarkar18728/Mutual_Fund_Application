import {
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
  View,
} from 'react-native';
import React from 'react';
import { ms } from '../../utils/metric';
import { Colors } from '../../theme';

interface CustomTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
}

export const CustomText = React.memo(
  ({ style, children, ...rest }: CustomTextProps) => {
    return (
      <Text
        allowFontScaling={false}
        style={[
          {
            includeFontPadding: false,
            color: Colors.Black,
            fontSize: ms(12),
          },
          style,
        ]}
        {...rest}
      >
        {children}
      </Text>
    );
  },
);
