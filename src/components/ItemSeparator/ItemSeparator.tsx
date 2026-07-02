import React from 'react';
import { StyleSheet, View } from 'react-native';

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

export default React.memo(ItemSeparator);

const styles = StyleSheet.create({
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
