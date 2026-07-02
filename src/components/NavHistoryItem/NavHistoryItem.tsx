import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { ms, mvs } from '../../utils/metric';

export interface NavHistory {
  date: string;
  nav: string;
}

type Props = {
  item: NavHistory;
};

const NavHistoryItem = ({ item }: Props) => {
  return (
    <View style={styles.container}>
      <View>
        <CustomText style={styles.label}>Date</CustomText>
        <CustomText style={styles.date}>{item.date}</CustomText>
      </View>

      <View style={styles.rightContainer}>
        <CustomText style={styles.label}>NAV</CustomText>
        <CustomText style={styles.nav}>₹ {item.nav}</CustomText>
      </View>
    </View>
  );
};

export default React.memo(NavHistoryItem);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.White,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: ms(15),
    marginVertical: ms(5),
    borderRadius: ms(10),
    borderWidth: 1,
    borderColor: Colors.BORDERGRAY,
    height: ms(60),
  },
  label: {
    fontSize: ms(11),
    color: Colors.DARKGRAY,
    marginBottom: mvs(4),
  },
  date: {
    fontSize: ms(13),
    fontWeight: '500',
    color: Colors.CyanDark,
  },
  rightContainer: {
    alignItems: 'flex-end',
  },
  nav: {
    fontSize: ms(13),
    fontWeight: '700',
    color: Colors.BLUE,
  },
});
