import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Colors, Icons } from '../../theme';
import { ms, mvs } from '../../utils/metric';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  isFiltering?: boolean;
};

const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
  isFiltering = false,
}: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <Image source={Icons.search} style={styles.searchIcon} />

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.PLACEHOLDERCOLOR}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
      />

      {isFiltering ? (
        <ActivityIndicator size="small" color={Colors.BLUE} />
      ) : (
        value.length > 0 && (
          <TouchableOpacity onPress={onClear}>
            <Image source={Icons.cross} style={styles.searchIcon} />
          </TouchableOpacity>
        )
      )}
    </View>
  );
};

export default React.memo(SearchBar);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.White,
    marginHorizontal: ms(14),
    marginVertical: mvs(10),
    paddingHorizontal: ms(10),
    height: ms(45),
    borderRadius: ms(8),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    marginLeft: ms(8),
    fontSize: ms(14),
    color: Colors.Black,
    paddingVertical: 0,
  },
  searchIcon: {
    height: ms(18),
    width: ms(18),
    resizeMode: 'contain',
  },
});
