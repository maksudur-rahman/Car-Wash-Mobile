import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {CheckBox} from 'react-native-elements';
import React, {useEffect, useState} from 'react';
import {addNumbers, userLogin} from '../services/servicesm';
import {userLoginp} from '../services/api2';
import HeaderThree from '../Component/HeaderThree';
import {Alert} from 'react-native';
import {localizedStrings} from '../localization/Locale';
import {showMessage} from 'react-native-flash-message';
import LoadingScreen2 from './LoadingScreen2';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({navigation}) => {
  const [isSelected, setSelection] = useState(false);
  const [checked, setChecked] = React.useState(true);
  const [loader, setLoader] = useState(false);
  const toggleCheckbox = () => setChecked(!checked);
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [deviceID, setdeviceID] = useState('');

  const [selectedLanguage, setSelectedLanguage] = useState('en');
  console.log(selectedLanguage);

  const loadLanguage = async () => {
    try {
      const selectedLanguager = await AsyncStorage.getItem('selectedLanguage');
      console.log(selectedLanguager);

      if (selectedLanguager) {
        if (selectedLanguager == 'en-IN') {
          setSelectedLanguage('en');
        } else {
          setSelectedLanguage('sp');
        }
        // localizedStrings.setLanguage(selectedLanguage);
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  };

  useEffect(() => {
    loadLanguage();
    return () => {};
  }, []);

  // 69b4cfb7-892f-4f08-ba83-ee3b6d362e79
  OneSignal.setAppId('daa9c6db-74f3-4445-b971-8c512f1a53a2');

  OneSignal.setNotificationOpenedHandler(notification => {
    console.log('OneSignal: notification opened:', notification);
  });

  // Retrieve Player ID
  OneSignal.getDeviceState().then(deviceState => {
    if (deviceState) {
      const playerId = deviceState.userId;
      console.log('OneSignal Player ID:', playerId);
      setdeviceID(playerId);
      // You can send this Player ID to your backend server
      // to store it in your database for targeting notifications later.
    }
  });

  const signUpClick = () => {
    navigation.navigate('SignUpScreen');
  };
  const forgotPinClick = () => {
    navigation.navigate('ForgetYourPinScreen');
  };
  const nextClick = () => {
    navigation.navigate('OTPVerifyScreen');
  };

  const {
    ls_userName,
    ls_pin,
    ls_rememberMe,
    ls_login,
    ls_newHere,
    ls_signUp,
    ls_forgotPin,
    youraccount,
    userName,
  } = localizedStrings;
  function isValidPIN(pin) {
    const pattern = /^\d{4}$/;
    return pattern.test(pin);
  }

  const makeRequest = async () => {
    try {
      // request info
      const languageKey = await AsyncStorage.getItem('selectedLanguage');

      const params = {
        email: email,
        password: pin,
        deviceID: deviceID,
        language: languageKey,
      };
      console.log(params, 'params');

      let info = {};

      const {ls_pleaseEnterUserName, ls_pleaseEnter4DigitNumericPIN} =
        localizedStrings;

      if (!email) {
        // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
        //   cancelable: false
        // })

        showMessage({
          message: ls_pleaseEnterUserName,
          type: 'danger',
        });
      } else if (!isValidPIN(pin.trim())) {
        // Alert.alert("", ls_pleaseEnter4DigitNumericPIN, [{ text: "OK" }], {
        //   cancelable: false
        // });
        showMessage({
          message: ls_pleaseEnter4DigitNumericPIN,
          type: 'danger',
        });
      } else {
        setLoader(true);
        const response2 = await userLogin(params, navigation);
        setLoader(false);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: ColorPath.white}}>
      {loader && <LoadingScreen2 />}
      <HeaderThree nav={navigation} title={''} bpress={true} />
      <Text style={styles?.headingTitle1}>{ls_login}</Text>
      <Text style={styles?.headingTitle2}>{youraccount}</Text>
      <View style={styles.edittextStyle}>
        <Text
          style={{
            width: selectedLanguage == 'en' ? 115 : 150,
            marginLeft: 15,
            marginTop: -10,
            backgroundColor: ColorPath.white,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 500,
            color: ColorPath.black,
          }}>
          {userName}
        </Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
            source={require('../assets/images/user_icon.png')}
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.inputs}
            placeholder={userName}
          />
        </View>
      </View>
      <View style={styles.edittextStyle}>
        <Text
          style={{
            width: 30,
            marginLeft: 15,
            marginTop: -10,
            backgroundColor: ColorPath.white,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 500,
            color: ColorPath.black,
          }}>
          {ls_pin}
        </Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
            source={require('../assets/images/lock_icon.png')}
          />
          <TextInput
            value={pin}
            onChangeText={setPin}
            maxLength={4}
            keyboardType="number-pad"
            style={styles.inputs}
            placeholder={ls_pin}
          />
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {/* <CheckBox
            checked={checked}
            onPress={toggleCheckbox}
            // Use ThemeProvider to make change for all checkbox
            iconType="material-community"
            checkedIcon="checkbox-marked"
            uncheckedIcon="checkbox-blank-outline"
            checkedColor="darkblue"
          />
          <Text style={{marginLeft: -17}}>{ls_rememberMe}</Text> */}
        </View>

        <Text
          style={{
            marginRight: 17,
            fontWeight: 600,
            color: ColorPath.darkblue,
            fontSize: s(15),
            fontFamily: 'Lato-Bold',
            lineHeight: s(24),
          }}
          onPress={() => forgotPinClick()}>
          {ls_forgotPin}
        </Text>
      </View>
      <View style={{height: 350}}>
        <View style={{flex: 1}}></View>
        <View style={{flex: 1}}>
          <TouchableOpacity
            style={{
              margin: 5,
              backgroundColor: ColorPath.darkblue,
              height: 50,
              marginLeft: 20,
              marginRight: 20,
              borderRadius: 10,
            }}
            onPress={() => makeRequest()}
            // onPress={()=> nextClick()}
          >
            <Text
              style={{
                color: ColorPath.white,
                fontWeight: 500,
                textAlign: 'center',
                marginTop: 13,
                fontSize: s(15),
                fontFamily: 'Lato-Regular',
                lineHeight: s(24),
              }}>
              {ls_login}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            marginBottom: 30,
            flex: 1,
          }}>
          <Text
            style={{
              fontSize: s(15),
              fontFamily: 'Lato-Regular',
              lineHeight: s(24),
              color: ColorPath.black,
            }}>
            {ls_newHere}{' '}
          </Text>
          <Text
            style={{
              fontSize: s(15),
              fontFamily: 'Lato-Bold',
              lineHeight: s(24),
              color: ColorPath.darkblue,
              fontWeight: 600,
            }}
            onPress={() => signUpClick()}>
            {' '}
            {ls_signUp}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  imageStyle: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },

  edittextStyle: {
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
    marginLeft: s(18),
    marginRight: s(18),
    marginTop: s(25),
  },
  inputs: {
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    flex: 1,
    color: '#000',
    marginLeft: 5,
  },

  headingTitle1: {
    fontSize: s(20),
    marginTop: s(10),
    marginLeft: s(20),
    color: ColorPath.black,
    fontFamily: 'Lato-Regular',
    lineHeight: s(24),
  },
  headingTitle2: {
    fontSize: s(40),
    marginTop: s(1),
    marginLeft: s(20),
    color: ColorPath.black,
    fontWeight: '600',
    fontFamily: 'Lato-Regular',
    lineHeight: s(44),
  },
});
