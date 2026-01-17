import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import HeaderThree from '../Component/HeaderThree';
import React, {useEffect, useState} from 'react';
import {CountryPicker} from 'react-native-country-codes-picker';
import {city, signup} from '../services/servicesm';
import LodingScreen from './LodingScreen';
import LoadingScreen2 from './LoadingScreen2';
import PickerModal from 'react-native-picker-modal-view';
import {localizedStrings} from '../localization/Locale';
import {showMessage} from 'react-native-flash-message';
import {SelectList} from 'react-native-dropdown-select-list';
import AsyncStorage from '@react-native-async-storage/async-storage';
const {
  View,
  StyleSheet,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} = require('react-native');

const SignUpScreen = ({navigation}) => {
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('+504');
  const [userData, setUserData] = useState({});
  const [loader, setLoader] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);

  const [selected, setSelected] = React.useState('');

  const hendleToChange = (name, value) => {
    setUserData({...userData, [name]: value});
  };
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

  // Call loadLanguage during app startup to set the language

  // useEffect(() => {

  //   return () => {};
  // }, []);
  const nextClick = () => {
    navigation.navigate('LoginScreen');
  };

  useEffect(() => {
    navigation.addListener('focus', () => {
      getUserDate();
      loadLanguage();
    });

    return () => {};
  }, []);

  const getUserDate = async () => {
    setLoader(true);
    const responseApiCity = await city();
    setLoader(false);
    if (responseApiCity?.success) {
      const cities = responseApiCity?.cityList.map(item => ({
        Id: item.id,
        Name: item.city,
        Value: item.city,
        key: item?.id,
        value: item?.city,
      }));
      setCityList(cities);
    }
  };

  const [isProfileEditable, setIsProfileEditable] = useState(true); // Assuming it's initially editable

  // Function to handle city selection
  const handleSelectCity = city => {
    setSelectedCity(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectCityClose = () => {
    // Handle any logic you need when the modal is closed
  };

  const isValidPIN = pin => {
    const pattern = /^\d{4}$/;
    return pattern.test(pin);
  };

  const isMobileNumber = number => {
    const pattern = /^\d{8}$/;
    return pattern.test(number);
  };

  const isEmailAddress = email => {
    // const pattern = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
    const pattern = /\w+@\w+\.\w+/;
    return pattern.test(email);
  };

  const hendleToSubmit = async () => {
    const {
      ls_selectYourCity,
      ls_pleaseSelectYourCity,
      ls_pleaseEnterUserName,
      ls_pleaseEnter4DigitNumericPIN,
      ls_pleaseEnterPIN,
      ls_pleaseEnterConfirmPIN,
      ls_PINnotmatch,
      ls_pleaseEnterYourFirstName,
      ls_pleaseEnterYourLastName,
      ls_pleaseEnterValidEmailAddress,
      ls_pleaseEnterValidEmailAddressblank,
      ls_pleaseEnterValidMobileNumber,
      ls_pleaseEnterValidMobileNumberblank,
      ls_pleaseAcceptTermsConditions,
    } = localizedStrings;

    // signup()
    function isValidPIN(pin) {
      const pattern = /^\d{4}$/;
      return pattern.test(pin);
    }

    if (!userData?.firstName) {
      // Alert.alert("", ls_pleaseEnterYourFirstName, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: ls_pleaseEnterYourFirstName,
        type: 'danger',
      });
    } else if (!userData?.lastName) {
      showMessage({
        message: ls_pleaseEnterYourLastName,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterYourLastName, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!userData?.userName) {
      showMessage({
        message: ls_pleaseEnterUserName,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!userData?.emailId) {
      showMessage({
        message: ls_pleaseEnterValidEmailAddressblank,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterValidEmailAddress, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!isEmailAddress(userData?.emailId)) {
      showMessage({
        message: ls_pleaseEnterValidEmailAddress,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterValidEmailAddress, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!userData?.mobile) {
      showMessage({
        message: ls_pleaseEnterValidMobileNumberblank,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterValidMobileNumber, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (userData?.mobile?.length != 8) {
      showMessage({
        message: ls_pleaseEnterValidMobileNumber,
        type: 'danger',
      });
      // Alert.alert("", ls_pleaseEnterValidMobileNumber, [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!userData?.password) {
      showMessage({
        message: ls_pleaseEnterPIN,
        type: 'danger',
      });
      // Alert.alert("", "pin invalid", [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (!isValidPIN(userData?.password.trim())) {
      // Alert.alert("", ls_pleaseEnter4DigitNumericPIN, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: ls_pleaseEnter4DigitNumericPIN,
        type: 'danger',
      });
    } else if (!userData?.confirmPassword) {
      showMessage({
        message: ls_pleaseEnterConfirmPIN,
        type: 'danger',
      });
      // Alert.alert("", "pin invalid", [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else if (userData?.password !== userData?.confirmPassword) {
      showMessage({
        message: ls_PINnotmatch,
        type: 'danger',
      });
      // Alert.alert("", "pin not match", [{ text: "OK" }], {
      //   cancelable: false
      // });
    } else {
      const foundObject = cityList.find(item => item.value === selected);

      const params = {
        name: userData?.firstName,
        lastName: userData?.lastName,
        email: userData?.userName,
        emailId: userData?.emailId,
        password: userData?.password,
        mobile: userData?.mobile,
        cityId: foundObject.Id,
      };
      setLoader(true);

      const responseapi = await signup(params);
      setLoader(false);

      if (responseapi?.success) {
        navigation.navigate('LoginScreen');
      } else {
        showMessage({
          message: responseapi?.message,
          type: 'danger',
        });
        // Alert.alert("", responseapi?.message, [{ text: "OK" }], {
        //   cancelable: false
        // });
      }
    }
  };

  const {
    ls_createYourAccount,
    ls_userName,
    ls_pin,
    ls_pleaseEnterPIN,
    ls_pleaseEnterConfirmPIN,
  
    newaccount,
    ls_create,
    ls_firstName,
    ls_pleaseEnterYourFirstName,
    ls_lastName,
    ls_emailId,
    ls_mobileNumber,
    ls_acceptTermsAndConditions,
    ls_signUp,
    ls_alreadyHaveAnAccount,
    ls_selectYourCity,
    ls_pleaseEnterYourLastName,
    ls_pleaseEnterUserName,
    ls_pleaseEnterValidEmailAddressblank,
    ls_pleaseEnterValidMobileNumberblank,
    ls_signIn,
    ls_search,
  } = localizedStrings;

  return (
    <View style={{flex: 1}}>
      <HeaderThree nav={navigation} title={''} bpress={true} />

      {loader ? (
        <LoadingScreen2 />
      ) : (
        <ScrollView style={{flex: 1, backgroundColor: ColorPath.white}}>
          <Text style={styles.headingTitle1}>{ls_create}</Text>
          <Text style={styles.headingTitle2}>{newaccount}</Text>

          <View
            style={{
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              marginTop: s(20),
            }}>
            <View style={styles.edittextStyle2}>
              <Text
                style={{
                  width: 75,
                  marginLeft: 15,
                  marginTop: -10,
                  backgroundColor: ColorPath.white,
                  textAlign: 'center',
                  fontSize: 14,
                  fontWeight: 500,
                  color: ColorPath.black,
                }}>
                {ls_firstName}
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginBottom: 5,
                    marginLeft: 10,
                  }}
                  source={require('../assets/images/user_icon.png')}
                />
                <TextInput
                  value={userData?.firstName}
                  onChangeText={e => hendleToChange('firstName', e)}
                  style={{marginLeft: 5, marginRight: 30, color: '#000'}}
                  placeholder={ls_firstName}
                />
              </View>
            </View>

            <View style={styles.edittextStyle2}>
              <Text
                style={{
                  width: 75,
                  marginLeft: 15,
                  marginTop: -10,
                  backgroundColor: ColorPath.white,
                  textAlign: 'center',
                  fontSize: 14,
                  fontWeight: 500,
                  color: ColorPath.black,
                }}>
                {ls_lastName}
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginBottom: 5,
                    marginLeft: 10,
                  }}
                  source={require('../assets/images/user_icon.png')}
                />
                <TextInput
                  value={userData?.lastName}
                  onChangeText={e => hendleToChange('lastName', e)}
                  style={{marginLeft: 5, marginRight: 30, color: '#000'}}
                  placeholder={ls_lastName}
                />
              </View>
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'en' ? 85 : 150,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {ls_userName}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
                source={require('../assets/images/user_icon.png')}
              />
              <TextInput
                value={userData?.userName}
                onChangeText={e => hendleToChange('userName', e)}
                style={styles.inputField}
                placeholder={ls_pleaseEnterUserName}
              />
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'en' ? 65 : 80,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {ls_emailId}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
                source={require('../assets/images/mail_icon.png')}
              />
              <TextInput
                value={userData?.emailId}
                onChangeText={e => hendleToChange('emailId', e)}
                style={styles.inputField}
                placeholder={ls_pleaseEnterValidEmailAddressblank}
              />
            </View>
          </View>

          {/* 
        <TouchableOpacity
          onPress={() => setShow(true)}
          style={{
            width: '80%',
            height: 60,
            backgroundColor: 'black',
            padding: 10,
          }}
        >
          <Text style={{
            color: 'white',
            fontSize: 20
          }}>
            {countryCode}
          </Text>
        </TouchableOpacity> */}

          <CountryPicker
            show={show}
            searchMessage={''}
            // when picker button press you will get the country object with dial code
            pickerButtonOnPress={item => {
              setCountryCode(item.dial_code);
              setShow(false);
            }}
          />
          {/* <Text
            style={{
              color: 'black',
              fontSize: 20,
            }}>
            {countryCode}
          </Text> */}
          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: 105,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {ls_mobileNumber}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TouchableOpacity
                // onPress={() => setShow(true)}
                style={{
                  // width: '30%',
                  height: 50,
                  backgroundColor: '#FFFFFF',
                  padding: 10,
                  paddingTop: 13,
                  flexDirection: 'row',
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: 15,
                  }}>
                  {countryCode} |
                </Text>
                {/* <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginBottom: 5,
                    marginLeft: 10,
                  }}
                  source={require('../assets/images/arrow_down.png')}
                /> */}
              </TouchableOpacity>
              <TextInput
                value={userData?.mobile}
                keyboardType="number-pad"
                onChangeText={e => hendleToChange('mobile', e)}
                style={styles.inputField}
                placeholder={ls_pleaseEnterValidMobileNumberblank}
              />
            </View>
          </View>

          {/* <View style={styles.edittextStyle}>
          <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Select City</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/city_icon.png')} />
            <TextInput style={styles.inputField} placeholder="Enter your city" />
          </View></View> */}

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: 145,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {ls_selectYourCity}
            </Text>
            <SelectList
              setSelected={val => setSelected(val)}
              data={cityList}
              dropdownStyles={styles.dropdown}
              boxStyles={{
                paddingLeft: 35,
                borderColor: ColorPath.gray_outline,
                borderWidth: 0,
                color: '#000',
              }}
              save="value"
              value={selected}
              defaultValue={selected}
              defaultOption={selectedCity}
              placeholder={ls_selectYourCity}
            />

            <Image
              style={{
                width: 20,
                height: 20,
                marginBottom: 5,
                marginLeft: 10,
                position: 'absolute',
                top: 17,
              }}
              source={require('../assets/images/city_icon.png')}
            />
          </View>

          {/* <PickerModal
              items={cityList}
              selected={selectedCity}
              onSelected={handleSelectCity}
              onClosed={handleSelectCityClose}
              disabled={!isProfileEditable}
              backButtonDisabled
              showToTopButton={true}
              showAlphabeticalIndex={true}
              autoGenerateAlphabeticalIndex={true}
              searchPlaceholderText="Search cities"
              renderSelectView={(disabled, selected, showModal) =>
                <TouchableOpacity onPress={showModal}>
                  <View style={styles.edittextStyle} >
                    <Text style={{ width: 145, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>{ls_selectYourCity}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/city_icon.png')} />

                      <Text style={styles.inputField2}>{selectedCity?.Name ? selectedCity?.Name : ls_selectYourCity}</Text>
                   <TextInput value={UserDataEdit?.cityName} onChangeText={e => hendletochange("cityName", e)} style={styles.inputField} placeholder="Enter your city" />  
                    </View></View>
                </TouchableOpacity>

              }

            /> */}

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
                value={userData?.password}
                maxLength={4}
                keyboardType="number-pad"
                onChangeText={e => hendleToChange('password', e)}
                style={styles.inputField}
                placeholder={ls_pleaseEnterPIN}
              />
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: 80,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              Confirm Pin
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
                source={require('../assets/images/lock_icon.png')}
              />
              <TextInput
                value={userData?.confirmPassword}
                keyboardType="number-pad"
                onChangeText={e => hendleToChange('confirmPassword', e)}
                style={styles.inputField}
                placeholder={ls_pleaseEnterConfirmPIN}
                maxLength={4}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              hendleToSubmit();
            }}
            style={{
              margin: 5,
              backgroundColor: ColorPath.darkblue,
              height: 45,
              marginLeft: 25,
              marginRight: 25,
              borderRadius: 10,
              marginTop: 20,
            }}>
            <Text
              style={{
                color: ColorPath.white,
                fontWeight: 500,
                textAlign: 'center',
                marginTop: 13,
              }}>
              {ls_signUp}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('LoginScreen');
            }}
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: 20,
              marginBottom: 30,
            }}>
            <Text style={{fontSize: 14, color: ColorPath.black}}>
              {ls_alreadyHaveAnAccount}
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: ColorPath.darkblue,
                fontWeight: 600,
              }}>
              {' '}
              {ls_signIn}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  edittextStyle: {
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
    marginLeft: s(20),
    marginRight: s(20),
    marginTop: s(20),
  },
  edittextStyle2: {
    width: '43%',
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
  },

  inputField: {
    marginLeft: 5,
    marginRight: 30,
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    flex: 1,
    color: '#000',
    marginLeft: 5,
  },
  headingTitle1: {
    fontSize: s(22),
    marginTop: s(10),
    marginLeft: s(20),
    color: ColorPath.black,
    fontFamily: 'Lato-Regular',
    lineHeight: s(24),
  },
  headingTitle2: {
    fontSize: s(38),
    marginTop: s(1),
    marginLeft: s(20),
    color: ColorPath.black,
    fontWeight: '500',
    fontFamily: 'Lato-Bold',
    lineHeight: s(44),
  },
  inputField2: {
    paddingTop: 12,
    paddingBottom: 12,
    marginLeft: 5,
    marginRight: 30,
  },
});
