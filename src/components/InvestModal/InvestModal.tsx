import React, { useState, memo } from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Modal from 'react-native-modal';
import { ms, mvs } from '../../utils/metric';
import { Colors, Icons } from '../../theme';
import { Button } from '../../components/Button/Button';
import { CustomText } from '../CustomText/CustomText';
import { CustomTextInput } from '../TextInput/CustomTextInput';

interface InvestModalProps {
  isModalVisible: boolean;
  placeholder?: string;
  onBackdropPress?: () => void;
  onPressConfirm: () => void;
  enteredAmount: string;
  onChangeText: (T: string) => void;
  error?: string;
}

const InvestModal = (props: InvestModalProps) => {
  const {
    isModalVisible = false,
    onBackdropPress = () => {},
    onPressConfirm = () => {},
    enteredAmount = '',
    onChangeText = () => {},
    error = '',
  } = props;

  return (
    <Modal
      isVisible={isModalVisible}
      backdropColor={'#000'}
      backdropOpacity={0.1}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}
      animationInTiming={800}
      animationOutTiming={800}
      backdropTransitionOutTiming={0}
      avoidKeyboard={true}
      onBackdropPress={() => onBackdropPress()}
      style={{ margin: 0, flex: 1, justifyContent: 'flex-end' }}
    >
      <View style={styles.centeredView}>
        <TouchableOpacity
          style={styles.crossButtonContainer}
          onPress={() => {
            onBackdropPress();
          }}
        >
          <Image
            source={Icons.cross}
            resizeMode="contain"
            style={styles.crossIcon}
          />
        </TouchableOpacity>
        <View style={styles.modalView}>
          <View
            style={{
              width: '100%',
              alignSelf: 'center',
              marginTop: ms(15),
            }}
          >
            <CustomText style={styles.label}>Amount (Min ₹100)</CustomText>

            <CustomTextInput
              placeholder="Enter amount"
              placeholderTextColor={Colors.PLACEHOLDERCOLOR}
              keyboardType="decimal-pad"
              autoCapitalize="none"
              value={enteredAmount}
              onChangeText={onChangeText}
            />
            {error ? (
              <CustomText style={{ color: 'red', marginTop: 6 }}>
                {error}
              </CustomText>
            ) : null}

            <Button title={'Confirm'} onPress={onPressConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default memo(InvestModal);

const styles = StyleSheet.create({
  icon: {
    height: ms(15),
    width: ms(15),
    resizeMode: 'contain',
  },
  topText: {
    fontSize: ms(18),
    // fontFamily: FONTS.Poppins_SemiBold,
    color: Colors.Black,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  crossButtonContainer: {
    position: 'absolute',
    right: ms(15),
    top: ms(12),
    zIndex: 100,
  },
  crossIcon: {
    height: ms(18),
    width: ms(18),
    tintColor: Colors.Black,
  },

  label: {
    fontSize: ms(13),
    fontWeight: '600',
    color: Colors.CyanDark,
    marginBottom: mvs(6),
  },

  centeredView: {
    height: ms(250),
    paddingBottom: mvs(20),
    paddingTop: mvs(10),
    // paddingTop: normalize(10),
    // paddingHorizontal: 30,
    backgroundColor: '#fff',
    borderTopLeftRadius: ms(10),
    borderTopRightRadius: ms(20),
  },
  modalView: {
    paddingHorizontal: ms(16),
    paddingTop: mvs(10),
    // margin: 20,
  },
});
