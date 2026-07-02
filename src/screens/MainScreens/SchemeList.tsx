import { StyleSheet } from 'react-native';
import React, { useCallback, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../theme';
import Header from '../../components/Header/Header';
import Loader from '../../components/Loaders/Loader';
import SchemeItem, {
  SchemeProps,
} from '../../components/SchemeItem/SchemeItem';
import ItemSeparator from '../../components/ItemSeparator/ItemSeparator';
import ErrorView from '../../components/ErrorView/ErrorView';
import { navigate } from '../../navigations/RootNavigation';
import { Screens } from '../../navigations/appNavigation.type';
import useScheme from '../../hooks/useScheme';
import SearchBar from '../../components/SearchBar/SearchBar';
import { NoDataFound } from '../../components/NoDataComponent/NoDatafound';
import { FlashList } from '@shopify/flash-list';

const SchemeList = () => {
  const {
    loading,
    fetchSchemeList,
    error,
    handleSearch,
    filteredData,
    isFiltering,
    onClear,
    searchText,
  } = useScheme();

  useEffect(() => {
    fetchSchemeList();
  }, []);

  const onPressSchemeItem = useCallback((scheme_code: string | number) => {
    navigate(Screens.SchemeDetails, { scheme_code: scheme_code });
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: SchemeProps }) => (
      <SchemeItem
        item={item}
        onPress={() => onPressSchemeItem(item.schemeCode)}
      />
    ),
    [onPressSchemeItem],
  );

  const keyExtractor = useCallback(
    (item: SchemeProps, index: number) => `${item.schemeCode}-${index}`,
    [],
  );

  // Only show "No Data Found" once we're sure there's really nothing to
  // show — not mid-search, where filteredData can be briefly empty/stale
  // while the debounced filter is still resolving.
  const showEmptyState = !loading && !isFiltering;

  return (
    <SafeAreaView style={styles.container}>
      {/* Full-screen overlay only for the initial fetch — not for search */}
      <Loader visible={loading} />
      <Header title="Schema List" showBack={false} />
      {error ? (
        <ErrorView message={error} onRetry={fetchSchemeList} />
      ) : (
        <>
          <SearchBar
            value={searchText}
            onChangeText={handleSearch}
            onClear={onClear}
            isFiltering={isFiltering}
          />

          <FlashList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            keyboardShouldPersistTaps="handled"
            ItemSeparatorComponent={ItemSeparator}
            ListEmptyComponent={showEmptyState ? NoDataFound : null}
          />
        </>
      )}
    </SafeAreaView>
  );
};

export default SchemeList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.White,
  },
});
