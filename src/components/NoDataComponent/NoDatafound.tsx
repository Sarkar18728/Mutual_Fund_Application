import React from 'react';
import {
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  View,
  StyleProp,
  ImageStyle,
  TextStyle,
} from 'react-native';
import { ms, mvs } from '../../utils/metric';
import { Button } from '../Button/Button';
import { Colors, Icons } from '../../theme';
import { CustomText } from '../CustomText/CustomText';

interface NoDataComponentProps {
  showImage?: boolean;
  image?: ImageSourcePropType;
  title?: string;
  buttonTitle?: string;
  buttonVisible?: boolean;
  onPress?: () => void;
  imageStyle?: StyleProp<ImageStyle>;
  titleStyle?: StyleProp<TextStyle>;
}

export const NoDataFound = ({
  showImage = true,
  image = Icons.nodata,
  title = 'No data found',
  buttonTitle = '',
  buttonVisible = false,
  imageStyle = {},
  titleStyle = {},
  onPress = () => {},
}: NoDataComponentProps) => {
  return (
    <View
      style={{
        marginTop: '10%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {showImage && (
        <Image
          style={[styles.image, imageStyle]}
          source={image}
          resizeMode={'contain'}
        />
      )}

      <CustomText style={[styles.titleStyle, titleStyle]}>{title}</CustomText>
      {buttonVisible && (
        <Button
          title={buttonTitle}
          buttonContainerStyle={{
            width: '50%',
            height: ms(40),
            marginTop: mvs(10),
          }}
          titleStyle={{ fontSize: ms(12) }}
          onPress={() => onPress()}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  image: {
    height: ms(100),
    width: ms(100),
  },
  titleStyle: {
    marginTop: mvs(10),
    fontSize: ms(16),
    color: Colors.Black,
    textAlign: 'center',
    fontWeight: '500',
  },
});
