import React from 'react';
import {
  View,
  TextInput,
  ImageSourcePropType,
  StyleSheet,
  StyleProp,
  TextStyle,
  ViewStyle,
  Image,
  TouchableOpacity,
  TextInputProps,
  Text,
} from 'react-native';
var _ = require('lodash');
import { ms } from '../../utils/metric';
import { Colors } from '../../theme';
import { CustomText } from '../CustomText/CustomText';

interface CustomTextInputProps extends TextInputProps {
  onChangeText?: (T: string) => void;
  value?: string;
  editable?: boolean;
  containerstyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  secureTextEntry?: boolean;
  isRightIconVisible?: boolean;
  onPressSecure?: () => void;
  secureText?: string;
}
export const CustomTextInput = React.memo((props: CustomTextInputProps) => {
  const {
    onChangeText = () => {},
    value = '',
    editable = true,
    containerstyle = null,
    textInputStyle = null,
    secureTextEntry = false,
    isRightIconVisible = false,
    onPressSecure = () => {},
    secureText = 'Show',
  } = props;

  return (
    <View style={[styles.mainContainer, containerstyle]}>
      <TextInput
        editable={editable}
        placeholderTextColor={Colors.PLACEHOLDERCOLOR}
        onChangeText={onChangeText}
        allowFontScaling={false}
        secureTextEntry={secureTextEntry}
        value={value}
        style={[styles.textInput, textInputStyle]}
        {...props}
      />
      {isRightIconVisible && (
        <TouchableOpacity onPress={onPressSecure}>
          <CustomText style={styles.showText}>{secureText}</CustomText>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  mainContainer: {
    height: ms(50),
    width: '100%',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.BORDERGRAY,
    borderRadius: ms(10),
    paddingHorizontal: ms(12),
    backgroundColor: Colors.LIGHTGRAY,
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: ms(14),
    color: Colors.CyanDark,
  },
  showText: {
    color: Colors.BLUE,
    fontWeight: '600',
  },
});
