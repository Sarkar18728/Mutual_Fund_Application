import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header/Header';
import { Colors } from '../../theme';
import {
  AppNavigationProp,
  Screens,
} from '../../navigations/appNavigation.type';
import useScheme from '../../hooks/useScheme';
import Loader from '../../components/Loaders/Loader';
import { CustomText } from '../../components/CustomText/CustomText';
import { ms, mvs } from '../../utils/metric';
import NavHistoryItem from '../../components/NavHistoryItem/NavHistoryItem';
import ErrorView from '../../components/ErrorView/ErrorView';
import { FlashList } from '@shopify/flash-list';
import { NoDataFound } from '../../components/NoDataComponent/NoDatafound';

type Props = AppNavigationProp<Screens.SchemeDetails>;

const SchemeDetails = ({ route }: Props) => {
  const { loading, fetchSchemeDetails, schemeName, navHistory, error } =
    useScheme();

  useEffect(() => {
    fetchSchemeDetails(route.params.scheme_code);
  }, []);

  const renderHeader = () => {
    return <CustomText style={styles.schemeName}>{schemeName}</CustomText>;
  };
  const renderItem = useCallback(
    ({ item }: { item: { date: string; nav: string } }) => (
      <NavHistoryItem item={item} />
    ),
    [],
  );

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <Header title="Schema Details" showBack />
      {error ? (
        <ErrorView
          message={error}
          onRetry={() => fetchSchemeDetails(route.params.scheme_code)}
        />
      ) : (
        <FlashList
          ListHeaderComponent={renderHeader}
          data={navHistory}
          contentContainerStyle={{ padding: ms(20) }}
          renderItem={renderItem}
          ListEmptyComponent={!loading ? NoDataFound : null}
        />
      )}
    </SafeAreaView>
  );
};

export default SchemeDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.White,
  },

  schemeName: {
    fontSize: ms(14),
    fontWeight: '600',
    color: Colors.CyanDark,
    lineHeight: ms(19),
    marginBottom: mvs(5),
  },
});
