import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import ColorPath from '../assets/ColorPath';
import {useEffect, useState} from 'react';
import {RadioButton} from 'react-native-paper';
import {CheckBox} from 'react-native-elements';
import HeaderTwo from '../Component/HeaderTwo';
import {s} from 'react-native-size-matters';

import Modal from 'react-native-modal';
import {getData, serviceConfirm} from '../services/servicesm';
import {showMessage} from 'react-native-flash-message';
import {localizedStrings} from '../localization/Locale';
import {ScrollView} from 'react-native';

const ConfirmOrderScreen = ({navigation, route}) => {
  const [checked, setChecked] = useState('first');

  const nextClick = () => {
    setModalVisible(true);
    // navigation.navigate('OrderDetailScreen')
  };

  const [bookingDetails, setbookingDetails] = useState({});
  const [coupendescount, setcoupendescount] = useState(0);
  const [servicseprise, setservicseprise] = useState(0);
  const [servicsepriseafterroffeer, setservicsepriseafterroffeer] = useState(0);

  const bookingDetails2 = route?.params;

  useEffect(() => {
    navigation.addListener('focus', () => {
      // getuserDate()
      setbookingDetails(bookingDetails2);

      if (bookingDetails2?.couponInfo) {
        setservicseprise(bookingDetails2?.serviceAmount);

        const deiscopuntAmount = Math.round(
          (bookingDetails2?.serviceAmount *
            bookingDetails2?.couponInfo?.discountPercent) /
            100,
        );
        setservicsepriseafterroffeer(
          bookingDetails2?.serviceAmount - deiscopuntAmount,
        );
        setcoupendescount(bookingDetails2?.couponInfo?.discountPercent);
      } else {
        setservicseprise(bookingDetails2?.serviceAmount);
        setservicsepriseafterroffeer(bookingDetails2?.serviceAmount);
      }
    });
    return () => {};
  }, []);

  // bookService:
  const {ls_Setting, ls_Offers, ls_Garage, ls_Orders} = localizedStrings;
  const hendletosubmit = async () => {
    const response = await getData();

    const {serviceId} = bookingDetails;
    const params = {
      userId: response?.userInfo?.userId,
      serviceId: serviceId,
      // payMethod:
      // (paymentMode === 0 && "Cash") || (paymentMode === 1 && "Card")
      payMethod: checked == 'first' ? 'Cash' : 'Card',
    };
    if (bookingDetails?.couponInfo) {
      const {id: couponCodeId, discountPercent} = bookingDetails?.couponInfo;

      // adding to params
      params.couponCodeId = couponCodeId;
      params.discountPercent = discountPercent;
    }

    const responseApiDate = await serviceConfirm(params);

    const {success, message} = responseApiDate;
    if (success) {
      
      showMessage({
        message: message,
        type: 'success',
      });
      navigation.navigate(ls_Orders);
    } else {
      showMessage({
        message: message,
        type: 'danger',
      });
    }
  };

  // serviceConfirm

  //   const hendleToNext = () => {
  //     if (check_cridits?.data?.credit_limit <= 0) {
  //       setModalVisible(true);
  //     } else if (check_cridits?.data?.today_seen == true) {
  //       setModalVisible1(true);
  //       // props.navigation.navigate('PayAttentionscreeen');
  //     } else {
  //       props.navigation.navigate('PayAttentionscreeen');
  //     }
  //   };

  const [isModalVisible, setModalVisible] = useState(false);
  // localization
  const {
    ls_confirmOrder,
    ls_applycoupen,
    ls_doYouHaveAnyPromotionalCode,
    ls_enterPromoCode,
    ls_seeOffers,
    ls_apply,
    ls_remove,
    ls_subtotal,
    ls_promo,
    ls_grandTotal,
    ls_totala,
    ls_pay_50ToConfirmYourBooking,
    ls_book,
    ls_Confimation,
    ls_carditcard,
    ls_cash,
    ls_cashondelivery,
    ls_cdebitcard,
    ls_booknow,
    ls_discount,
    ls_okay,
    ls_thisreq,
  } = localizedStrings;

  return (
    <View style={{flex: 1}}>
      <HeaderTwo nav={navigation} title={ls_confirmOrder} bpress={true} />

      <ScrollView style={{backgroundColor: ColorPath.lightblue, flex: 1}}>
        <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
          <View style={styles.modalStyle}>
            <Image
              style={{height: 130, width: 170}}
              source={require('../assets/images/rightmodal.png')}
            />

            <Text style={styles.modalText}>{ls_Confimation} </Text>
            <Text style={styles.modalText2}>{ls_thisreq}</Text>
            <TouchableOpacity
              style={styles.buttonContainerModal}
              onPress={() => {
                setModalVisible(false);
                // props.navigation.navigate('Premium');
                navigation.navigate('OrderDetailScreen');
              }}>
              <Text style={styles.buttonTextModal}>{ls_okay}</Text>
            </TouchableOpacity>
          </View>
        </Modal>

        <View
          style={{
            flexDirection: 'row',
            margin: 20,
            backgroundColor: ColorPath.white,
            padding: 12,
            borderRadius: 5,
            borderColor: ColorPath.blue,
            borderWidth: 1,
            marginTop: 60,
          }}>
          <View
            style={{
              flexDirection: 'column',
              width: '80%',
              borderRightColor: '#9DCDFF',
              borderRightWidth: 1,
            }}>
            {bookingDetails &&
              bookingDetails?.services?.map(data => {
                return (
                  <Text style={{fontSize: 14, color: ColorPath.black}}>
                    {data},
                  </Text>
                );
              })}
            {/* <Text style={{ fontSize: 12, color: ColorPath.gray }}>Interior and exterior washing</Text> */}
          </View>

          <View
            style={{
              flexDirection: 'row',
              width: '20%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {/* <Text style={{ fontSize: 12, color: ColorPath.gray }}>Cost</Text> */}
            <Text
              style={{fontSize: 14, color: ColorPath.black, fontWeight: '600'}}>
              L{bookingDetails?.serviceAmount}
            </Text>
          </View>
        </View>

        <View style={{backgroundColor: ColorPath.white, padding: 20}}>
          <Text style={{color: ColorPath.gray, fontSize: 13}}>
            {ls_doYouHaveAnyPromotionalCode}
          </Text>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PromotionScreen2', {bookingDetails});
            }}
            style={{
              backgroundColor: ColorPath.lightblue,
              flexDirection: 'row',
              marginTop: 10,
              alignItems: 'center',
              justifyContent: 'center',
              alignContent: 'center',
              borderColor: ColorPath.lightblue_outline,
              borderWidth: 1,
              padding: 13,
              borderRadius: 5,
            }}>
            <View style={{height: 16, width: '8%', marginBottom: 5}}>
              <Image
                style={{height: 24, width: 24}}
                source={require('../assets/images/apply_coupon_img.png')}
              />
            </View>
            <Text
              style={{
                width: '80%',
                color: ColorPath.black,
                fontWeight: '500',
                marginLeft: 15,
                marginBottom: 3,
                fontFamily: 'Lato-Regular',
                lineHeight: s(18),
                fontSize: 16,
              }}>
              {ls_applycoupen}
            </Text>
            <View style={{height: 20, width: '10%'}}>
              <Image
                style={{height: 12, width: 10, marginTop: 3}}
                source={require('../assets/images/arrow_img.png')}
              />
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={{
            backgroundColor: ColorPath.white,
            padding: 10,
            margin: 15,
            borderRadius: 15,
          }}>
          <View style={{flexDirection: 'row', margin: 10}}>
            <Text style={{width: '85%'}}>{ls_subtotal}</Text>
            <Text style={{width: '15%'}}>L{servicseprise}</Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginLeft: 10,
              marginRight: 10,
              marginBottom: 10,
            }}>
            <Text
              style={{width: '85%', color: ColorPath.dark_green, fontSize: 15}}>
              {ls_discount} (Carwash)
            </Text>
            <Text
              style={{width: '15%', color: ColorPath.dark_green, fontSize: 15}}>
              {coupendescount}%
            </Text>
          </View>

          <View
            style={{
              marginLeft: 10,
              marginRight: 10,
              marginBottom: 15,
              padding: 0.3,
              backgroundColor: ColorPath.blue,
              marginTop: 15,
            }}></View>

          <View
            style={{
              flexDirection: 'row',
              marginLeft: 10,
              marginRight: 10,
              marginBottom: 10,
            }}>
            <Text
              style={{
                width: '85%',
                color: ColorPath.black,
                fontSize: 15,
                fontWeight: '500',
              }}>
              {ls_totala}
            </Text>
            <Text
              style={{
                width: '15%',
                color: ColorPath.black,
                fontSize: 15,
                fontWeight: '500',
              }}>
              L{servicsepriseafterroffeer}
            </Text>
          </View>
        </View>

        <View style={{flexDirection: 'row', marginTop: 10}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: ColorPath.white,
              alignItems: 'center',
              marginLeft: 10,
              width: '45%',
              borderRadius: 15,
            }}>
            <CheckBox
              style={{marginLeft: -15}}
              checked={checked == 'first'}
              onPress={() => setChecked('first')}
              checkedIcon="dot-circle-o"
              uncheckedIcon="circle-o"
            />

            <Text
              style={{
                fontSize: 14,
                marginLeft: -15,
                color: ColorPath.darkblue,
                marginRight: 15,
                fontFamily: 'Lato-Regular',
                lineHeight: s(18),
              }}>
              {ls_cashondelivery}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: ColorPath.white,
              alignItems: 'center',
              marginLeft: 10,
              width: '45%',
              borderRadius: 15,
            }}>
            <CheckBox
              style={{}}
              checked={checked == 'second'}
              onPress={() => setChecked('second')}
              checkedIcon="dot-circle-o"
              uncheckedIcon="circle-o"
            />

            <Text
              style={{
                fontSize: 14,
                marginLeft: -15,
                color: ColorPath.darkblue,
                marginRight: 15,
                fontFamily: 'Lato-Regular',
                lineHeight: s(18),
              }}>
              {ls_cdebitcard}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={{
            margin: 5,
            backgroundColor: ColorPath.darkblue,
            height: 50,
            marginLeft: 20,
            marginRight: 20,
            borderRadius: 10,
            marginTop: 20,
          }}
          onPress={() => hendletosubmit()}>
          <Text
            style={{
              color: ColorPath.white,
              fontWeight: 600,
              textAlign: 'center',
              marginTop: 13,
              fontFamily: 'Lato-Regular',
              lineHeight: s(18),
              fontSize: 16,
            }}>
            {ls_booknow}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ConfirmOrderScreen;

const styles = StyleSheet.create({
  buttonContainerModal: {
    // flexDirection: 'row',
    backgroundColor: '#0E2F52',
    borderRadius: 10,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    // alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,

    shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: {width: 1, height: 1},
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  modalStyle: {
    // flex: 1,
    backgroundColor: '#FFFFFF',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: 20,
    // padding: 20,

    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  modalText: {
    fontSize: 23,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 20,
  },
  modalText2: {
    fontSize: 15,
    color: '#959595',
    textAlign: 'center',
  },

  buttonTextModal: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
