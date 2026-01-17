import {useEffect, useState} from 'react';
import HeaderTwo from '../Component/HeaderTwo';
import ColorPath from '../assets/ColorPath';
import {applyCoupon, getData, offer} from '../services/servicesm';
import {localizedStrings} from '../localization/Locale';
import {s} from 'react-native-size-matters';
import {showMessage} from 'react-native-flash-message';

const {
  Vibration,
  View,
  ImageBackground,
  Image,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} = require('react-native');

const PromotionScreen2 = ({navigation, route}) => {
  const data = [
    {id: '1', title: 'Item 1'},
    {id: '2', title: 'Item 2'},
    {id: '3', title: 'Item 3'},
    {id: '4', title: 'Item 3'},
    {id: '5', title: 'Item 3'},
    {id: '6', title: 'Item 3'},
    // Add more items as needed
  ];

  const {bookingDetails} = route?.params;

  console.log(bookingDetails);

  const [UserOffer, setUserOffer] = useState([]);

  useEffect(() => {
    getuserDate();
    return () => {};
  }, []);

  const {
    ls_bookService,
    ls_deleteTitle,
    ls_deleteMessage,
    ls_cancel,
    ls_ok,
    ls_moreoffer,
  } = localizedStrings;

  const getuserDate = async () => {
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
      serviceId: bookingDetails?.serviceId,
    };

    const responseapi = await offer(params);
    //  viewVehicle

    console.log(responseapi);

    if (responseapi?.success) {
      setUserOffer(responseapi?.offerInfo);
    }
  };

  const [promocode, setpromocode] = useState('');

  const hendletosubmitpromo = async e => {
    try {
      // applyCoupon

      const params = {
        // userId: response?.userInfo?.userId
        serviceId: bookingDetails.serviceId,
        couponCode: e,
      };

      const responseapi = await applyCoupon(params);
      console.log(responseapi);

      if (responseapi?.success) {
        bookingDetails.couponInfo = responseapi?.coupon;
        navigation.navigate('ConfirmOrderScreen', bookingDetails);
        // setUserOffer(responseapi?.offerInfo)
      } else {
        showMessage({
          message: responseapi?.message,
          type: 'danger',
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const hendletosubmitfromsearch = () => {
    if (!promocode) {
      showMessage({
        message: 'please enter coupon code',
        type: 'danger',
      });
    } else {
      hendletosubmitpromo(promocode);
    }
  };
  const hendletosubmitfromlist = code => {
    hendletosubmitpromo(code);
  };

  const rendomColor = ['#FFC7C7', '#FFEFC7', '#EDFFC7', '#C7FFF1'];

  // Render function for each item in the horizontal list
  const renderItem = ({item}) => {
    const randomIndex = Math.floor(Math.random() * rendomColor.length);

    // Random index se corresponding item ko nikal lein
    const randomItem = rendomColor[randomIndex];

    return (
      <View style={styles.proBox}>
        {/* <View style={styles.leftBox}> */}
        <View
          style={{
            flex: 1,
            height: 180,
            backgroundColor: randomItem,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={styles.wrapper}>
            <Text style={styles.rotatedText}>Coupon</Text>
          </View>

          <View style={styles.topCircle}></View>
          <View style={styles.bottomCircle}></View>
        </View>
        <View style={styles.rightBox}>
          <View style={{flexDirection: 'row'}}>
            {/* 
            <View style={{ flex: 1, textAlign: "center", justifyContent: "center", alignItems: "center", }}>
              <TouchableOpacity style={{ borderColor: "#CCD5E2", borderWidth: 1, textAlign: "center", justifyContent: "center", alignItems: "center", paddingHorizontal: 9, borderRadius: 5 }}>

                <Text style={{ color: "#459EFC", textAlign: "center" }}>PAYTM</Text>
              </TouchableOpacity>
            </View> */}
            <View style={{flex: 2}}>
              <Text style={{fontSize: 15, fontWeight: '700', color: '#000000'}}>
                {item.promoCode}
              </Text>
            </View>
            <View style={{flex: 1}}>
              <TouchableOpacity
                onPress={() => {
                  hendletosubmitfromlist(item.promoCode);
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: '700',
                    color: '#000000',
                    paddingLeft: 10,
                  }}>
                  Apply
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={{color: '#1E7907', marginTop: 10, fontSize: 16}}>
            {item.description}
          </Text>
          <View
            style={{
              borderBottomWidth: 1,
              borderStyle: 'dashed',
              marginTop: 15,
            }}></View>
          <Text style={{marginTop: 10, fontSize: 16}}>{item.message}</Text>
        </View>
      </View>
    );
  };
  const renderItem2 = ({item}) => {
    const randomIndex = Math.floor(Math.random() * rendomColor.length);

    // Random index se corresponding item ko nikal lein
    const randomItem = rendomColor[randomIndex];

    return (
      <View style={styles.proBox}>
        {/* <View style={styles.leftBox}> */}
        <View
          style={{
            flex: 1,
            height: 180,
            backgroundColor: randomItem,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={styles.wrapper}>
            <Text style={styles.rotatedText}>Coupon</Text>
          </View>

          <View style={styles.topCircle}></View>
          <View style={styles.bottomCircle}></View>
        </View>
        <View style={styles.rightBox}>
          <View style={{flexDirection: 'row'}}>
            {/* 
            <View style={{ flex: 1, textAlign: "center", justifyContent: "center", alignItems: "center", }}>
              <TouchableOpacity style={{ borderColor: "#CCD5E2", borderWidth: 1, textAlign: "center", justifyContent: "center", alignItems: "center", paddingHorizontal: 9, borderRadius: 5 }}>

                <Text style={{ color: "#459EFC", textAlign: "center" }}>PAYTM</Text>
              </TouchableOpacity>
            </View> */}
            <View style={{flex: 2}}>
              <Text style={{fontSize: 15, fontWeight: '700', color: '#000000'}}>
                PAYTMCARWASH
              </Text>
            </View>
            <View style={{flex: 1}}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '700',
                  color: '#000000',
                  paddingLeft: 10,
                }}>
                Apply
              </Text>
            </View>
          </View>

          <Text style={{color: '#1E7907', marginTop: 10, fontSize: 16}}>
            Get flat L25 cashback using Paytm Wallet{' '}
          </Text>
          <View
            style={{
              borderBottomWidth: 1,
              borderStyle: 'dashed',
              marginTop: 15,
            }}></View>
          <Text style={{marginTop: 10, fontSize: 16}}>
            Applicable on Paytm wallet transaction above L70
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={{flex: 1}}>
      <HeaderTwo nav={navigation} title={'Promotion'} bpress={true} />
      <View
        style={{
          flex: 1,
          backgroundColor: ColorPath.white,
          paddingTop: 10,
          backgroundColor: '#F8FAFF',
        }}>
        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <TextInput
              // keyboardType="number-pad"
              // value={vehicleDeatisls?.year} onChangeText={e => hendletochange("year", e)}
              style={styles?.inputs}
              placeholder="Enter Coupon Code"
              onChangeText={e => {
                setpromocode(e);
              }}
            />
            <TouchableOpacity
              onPress={() => {
                hendletosubmitfromsearch();
              }}>
              {/* <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/year.png')} /> */}
              <Text style={{fontSize: 15, fontWeight: '700', color: '#000000'}}>
                Apply
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text
          style={{
            fontSize: 18,
            color: '#000000',
            marginVertical: 10,
            marginLeft: 10,
          }}>
          {ls_moreoffer}
        </Text>

        <FlatList
          data={UserOffer}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          // Set to true for horizontal scrolling
        />
      </View>
    </View>
  );
};

export default PromotionScreen2;

const styles = StyleSheet.create({
  proBox: {
    backgroundColor: '#ffffff',
    height: 180,
    marginBottom: 20,
    width: '94%',
    marginLeft: '3%',
    flexDirection: 'row',
  },
  leftBox: {
    flex: 1,
    height: 180,
    backgroundColor: '#FFC7C7',
    justifyContent: 'center',
    alignItems: 'center',
    // padding:-20
  },
  rightBox: {
    height: 180,
    flex: 4,
    padding: 10,
  },
  topCircle: {
    backgroundColor: '#F8FAFF',
    height: 20,
    width: 20,
    borderRadius: 50,
    position: 'absolute',
    top: -9,
    right: -9,
  },
  bottomCircle: {
    backgroundColor: '#F8FAFF',
    height: 20,
    width: 20,
    borderRadius: 50,
    position: 'absolute',
    bottom: -9,
    right: -9,
  },
  wrapper: {
    width: 180, // Specify width to match the height of the container
    height: 180,
    overflow: 'hidden', // Hide overflowed content
    justifyContent: 'center',
    alignItems: 'center',
  },
  // rotatedText: {
  //   transform: [{ rotate: '-90deg' }],
  //   fontSize: 18,
  //   fontWeight: "700",
  //   color: "#000000",
  //   overflow: 'hidden'
  // },
  rotatedText: {
    transform: [{rotate: '-90deg'}],
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
  },
  edittextStyle: {
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
    marginLeft: s(10),
    marginRight: s(10),
    marginTop: s(10),
  },
  edittextStyle2: {
    width: '43%',
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
  },
  inputs: {
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    // flex: 1,
    color: '#000',
    marginLeft: 5,
    width: '80%',
  },
  inputstest: {
    height: 40,
    marginRight: 17,
    borderBottomColor: '#000',
    flex: 1,
    color: '#00000098',
    marginLeft: 5,
    marginTop: 10,
  },
});
