import React, { memo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ms, mvs } from '../../utils/metric';
import { Colors, Icons } from '../../theme';
import { CustomText } from '../CustomText/CustomText';

export interface SchemeProps {
  schemeCode: number;
  schemeName: string;
  isinGrowth: string | null;
  isinDivReinvestment: string | null;
}

interface SchemeItemProps {
  item: SchemeProps;
  onPress: () => void;
}

const SchemeItem = ({ item, onPress }: SchemeItemProps) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.card}>
      <View style={styles.leftContainer}>
        <CustomText style={styles.schemeName}>{item.schemeName}</CustomText>

        <CustomText style={styles.schemeCode}>
          Scheme Code: {item.schemeCode}
        </CustomText>
      </View>

      <Image
        source={Icons.rightarrow}
        resizeMode="contain"
        style={styles.arrow}
      />
    </TouchableOpacity>
  );
};

export default memo(SchemeItem);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginHorizontal: ms(12),
    marginVertical: mvs(5),

    paddingHorizontal: ms(14),
    paddingVertical: ms(14),

    borderRadius: ms(12),
    backgroundColor: '#FFFFFF',

    // borderWidth: 1,
    borderColor: '#E8EEF2',
  },

  pressed: {
    opacity: 0.8,
  },

  leftContainer: {
    flex: 1,
    marginRight: ms(10),
  },

  schemeName: {
    fontSize: ms(13),
    fontWeight: '600',
    color: Colors.CyanDark,
    lineHeight: ms(19),
  },

  schemeCode: {
    marginTop: mvs(6),
    fontSize: ms(12),
    color: '#6B7280',
  },

  arrow: {
    height: ms(12),
    width: ms(12),
  },
});
