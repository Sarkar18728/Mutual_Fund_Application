import { FlatList, Keyboard, StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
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
import InvestModal from '../../components/InvestModal/InvestModal';
import { Button } from '../../components/Button/Button';
import Toast from 'react-native-toast-message';

type Props = AppNavigationProp<Screens.SchemeDetails>;

const DECIMAL = /^\d{0,9}(\.\d{0,2})?$/;

const SchemeDetails = ({ route }: Props) => {
  const { loading, fetchSchemeDetails, schemeName, navHistory, error } =
    useScheme();

  const [investModalVisible, setInvestModalVisible] = useState<boolean>(false);
  const [amount, setAmount] = useState('');
  const [errorModal, setErrorModal] = useState('');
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

  const onChangeAmount = useCallback((val: string) => {
    setErrorModal('');
    if (DECIMAL.test(val)) {
      setAmount(val);
    }
  }, []);
  const onPressConfirm = useCallback(() => {
    if (amount === '') {
      setErrorModal('Please enter an amount');
      return;
    }

    if (Number(amount) < 100) {
      setErrorModal('Minimum amount to invest is ₹100');
      return;
    }

    setErrorModal('');
    setAmount('');
    setInvestModalVisible(false);
    Keyboard.dismiss();
    Toast.show({
      type: 'success',
      text2: 'Amount invested successfully',
    });
  }, [amount]);

  const onPressCancel = useCallback(() => {
    setInvestModalVisible(false);
    Keyboard.dismiss();
  }, []);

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
        <View style={styles.mainContainer}>
          <FlashList
            ListHeaderComponent={renderHeader}
            data={navHistory}
            contentContainerStyle={{ padding: ms(20) }}
            renderItem={renderItem}
            ListEmptyComponent={!loading ? NoDataFound : null}
          />
          {!loading && (
            <Button
              title="Invest"
              buttonContainerStyle={styles.btnCnt}
              onPress={() => setInvestModalVisible(prev => !prev)}
            />
          )}
        </View>
      )}
      <InvestModal
        isModalVisible={investModalVisible}
        enteredAmount={amount}
        onChangeText={onChangeAmount}
        onPressConfirm={onPressConfirm}
        onBackdropPress={onPressCancel}
        error={errorModal}
      />
    </SafeAreaView>
  );
};

export default SchemeDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  mainContainer: {
    flex: 1,
  },
  schemeName: {
    fontSize: ms(14),
    fontWeight: '600',
    color: Colors.CyanDark,
    lineHeight: ms(19),
    marginBottom: mvs(5),
  },
  btnCnt: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: mvs(10),
  },
});
