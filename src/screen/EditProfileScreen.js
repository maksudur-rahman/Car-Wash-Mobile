import LinearGradient from 'react-native-linear-gradient';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {localizedStrings} from '../localization/Locale';
import React, {useEffect, useState} from 'react';
import LodingScreen from './LodingScreen';
import {city, editProfile, getData, getProfile} from '../services/servicesm';
import SearchableDropdown from 'react-native-searchable-dropdown';
import {Alert, Button} from 'react-native';
import PickerModal from 'react-native-picker-modal-view';
import {showMessage} from 'react-native-flash-message';
import {SelectList} from 'react-native-dropdown-select-list';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Modal from 'react-native-modal';
import ImagePicker, {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import {URL} from '../services/url';
import axios from 'axios';
import {PermissionsAndroid} from 'react-native';
import {Platform} from 'react-native';
const {
  Vibration,
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} = require('react-native');

const EditProfileScreen = ({navigation}) => {
  const [UserData, setUserData] = useState({});
  const [UserDataEdit, setUserDataEdit] = useState({});
  const [loder, setloder] = useState(false);
  const [cityList, setcityList] = useState([]);
  const [language, setlanguage] = useState([
    {
      key: 'es-HN',
      value: 'Spanish',
    },
    {
      key: 'en-IN',
      value: 'English',
    },
  ]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [selected, setSelected] = React.useState('');
  const [selectedLan, setSelectedlan] = React.useState('');
  const [selectedLan2, setSelectedlan2] = React.useState(null);

  const [selectedvehicleimage, setSelectedvehicleimage] = useState([]);
  const [selectedvehicleimageuri, setSelectedvehicleimageuri] = useState('');
  console.log(selectedvehicleimage);
  console.log(selectedvehicleimage[0]?.uri);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisiblem, setModalVisiblem] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);
  console.log(isModalVisible);
  console.log(UserDataEdit);
  console.log("UserDataEdit",selectedLan);
  console.log("UserDataEdit",selectedLan2);
  console.log("UserDataEdit",selected);
  console.log("UserDataEdit",selectedCity);

  const {
    ls_bookService,
    ls_deleteTitle,
    ls_Photo,
    ls_camera,
    ls_deleteMessage,
    ls_cancel,
    ls_ok,
    ls_firstName,
    ls_lastName,
    editaccount,
    ls_userName,
    ls_Emails,
    ls_mobileNumber,
    ls_selectYourCity,
    ls_Languages,
    ls_pleaseupdateProfile,
  } = localizedStrings;
  const requestCameraPermission = async () => {
    try {
      const permission =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
      const granted = await PermissionsAndroid.request(permission, {
        title: 'Cool Photo App Camera Permission',
        message:
          'Cool Photo App needs access to your camera ' +
          'so you can take awesome pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      });
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the camera');
        return true;
      } else {
        console.log('Camera permission denied');
        return false;
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const hendletoselectimage = async () => {
    setModalVisible(false);
    const granted = await requestCameraPermission();

    if (granted) {
      // Permission granted, now you can proceed with accessing the photo library
    } else {
      // Linking.openSettings();
      // Permission denied, handle this scenario

      showMessage({
        message: ls_Photo,
        type: 'danger',
      });
      return false;
    }
    // const options = { noData: true };
    const options = {
      title: 'Select Image',
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };
    //    await requestPermission()
    const result = await launchImageLibrary(options);

    if (result?.assets) {
      setSelectedvehicleimageuri(result?.assets[0]?.fileName);
      setSelectedvehicleimage(result?.assets);
      setModalVisible2(true);
    }
    // launchImageLibrary(options, response => {

    //     if (response.uri && response.type.startsWith("image/")) {

    //         //   this.setState({
    //         //     vehicleImage: response,
    //         //     vehicleImageName: response.fileName
    //         //   });
    //     }
    // });
  };

  const requestPermissionsv2 = async () => {
    try {
      // Request Camera Permission
      const cameraPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Cool Photo App Camera Permission',
          message:
            'Cool Photo App needs access to your camera ' +
            'so you can take awesome pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      if (cameraPermission !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Camera permission denied');
        return false;
      }

      // Request Photo Gallery Permission
      const photoGalleryPermission =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

      const galleryPermission = await PermissionsAndroid.request(
        photoGalleryPermission,
        {
          title: 'Cool Photo App Photo Gallery Permission',
          message:
            'Cool Photo App needs access to your photo gallery ' +
            'so you can choose awesome pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      if (galleryPermission !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Photo gallery permission denied');
        return false;
      }

      console.log('You have both permissions');
      return true;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };
  const hendletoselectimagecamera = async () => {
    const granted = await requestPermissionsv2();
    setModalVisible(false);
    console.log(granted);
    if (granted) {
      // Permission granted, now you can proceed with accessing the photo library
    } else {
      showMessage({
        message: ls_camera,
        type: 'danger',
      });
      return false;
      // Linking.openSettings();
      // Permission denied, handle this scenario
    }
    // const options = { noData: true };
    const options = {
      title: 'Select Image',
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };
    //    await requestPermission()
    const result = await launchCamera(options);

    if (result?.assets) {
      setSelectedvehicleimageuri(result?.assets[0]?.fileName);
      setSelectedvehicleimage(result?.assets);
      setModalVisible2(true);
    }
    // launchImageLibrary(options, response => {

    //     if (response.uri && response.type.startsWith("image/")) {

    //         //   this.setState({
    //         //     vehicleImage: response,
    //         //     vehicleImageName: response.fileName
    //         //   });
    //     }
    // });
  };
  const hendletochange = (name, value) => {
    setUserDataEdit({...UserDataEdit, [name]: value});
  };

  useEffect(() => {
    navigation.addListener('focus', () => {
      getuserDate();
    });
    // getuserDate()
    return () => {};
  }, []);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  console.log('selectedLanguage---', selectedLanguage);

  const getuserDate = async () => {
    setloder(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    const responseapi = await getProfile(params);

    console.log(responseapi, 'responseapi');
    const responseapicity = await city(params);
    //  viewVehicle

    setloder(false);
    if (responseapi?.success) {
      setUserData(responseapi?.profile);
      setUserDataEdit(responseapi?.profile);

      setSelectedCity({
        Id: responseapi?.profile?.cityId,
        key: responseapi?.profile?.cityId,
        Name: responseapi?.profile?.cityName,
        Value: responseapi?.profile?.cityName,
        value: responseapi?.profile?.cityName,
      });

      const cities = responseapicity?.cityList.map(item => ({
        Id: item.id,
        Name: item.city,
        Value: item.city,
        key: item?.id,
        value: item?.city,
      }));

      const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');

      if (selectedLanguage) {
        if (selectedLanguage == 'en-IN') {
          setSelectedlan('English');
          setSelectedLanguage('en');
          setSelectedlan2({
            key: 'en-IN',
            value: 'English',
          });
        } else {
          setSelectedlan('Spanish');
          setSelectedLanguage('sp');
          setSelectedlan2({
            key: 'es-HN',
            value: 'Spanish',
          });
        }
        // localizedStrings.setLanguage(selectedLanguage);
      }

      setcityList(cities);
    }
  };

  const handleUpdateProfile = async () => {
    const {
      ls_pleaseEnterYourFirstName,
      ls_pleaseEnterYourLastName,
      ls_pleaseSelectYourCity,
      ls_Garage,
      ls_selectYourCity,
    } = localizedStrings;
    // editProfile

    if (UserDataEdit?.firstName.trim() == '') {
      // Alert.alert("", ls_pleaseEnterYourFirstName, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: ls_pleaseEnterYourFirstName,
        type: 'danger',
      });
    } else if (UserDataEdit?.lastName.trim() == '') {
      // Alert.alert("", ls_pleaseEnterYourLastName, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: ls_pleaseEnterYourLastName,
        type: 'danger',
      });
    }else if (!selected) {
      // Alert.alert("", ls_pleaseEnterYourLastName, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: ls_pleaseSelectYourCity,
        type: 'danger',
      });
    }  else {
      const response = await getData();
      if (selectedLan == 'es-HN') {
        localizedStrings.setLanguage('es-HN');
        await AsyncStorage.setItem('selectedLanguage', 'es-HN');
      } else {
        localizedStrings.setLanguage('en-IN');
        await AsyncStorage.setItem('selectedLanguage', 'en-IN');
      }
      const foundObject = cityList.find(item => item.key === selected);

      console.log(foundObject);
      console.log(selected);

      const languageKey = await AsyncStorage.getItem('selectedLanguage');
      const params = {
        userId: response?.userInfo?.userId,
        firstName: UserDataEdit?.firstName,
        lastName: UserDataEdit?.lastName,
        cityId: foundObject.Id,
        language: languageKey,
      };
      console.log(params);
      setloder(true);
      const responseapi = await editProfile(params);
      setloder(false);
      if (responseapi?.success) {
        setModalVisiblem(false);
        showMessage({
          message: responseapi?.message,
          type: 'success',
        });
        navigation.navigate(ls_Garage);
      } else {
        // Alert.alert("", responseapi?.message, [{ text: "OK" }], {
        //   cancelable: false
        // });
        showMessage({
          message: responseapi?.message,
          type: 'danger',
        });
      }
    }
  };
  const handleUpdateProfileImg = async () => {
    const {
      ls_pleaseEnterYourFirstName,
      ls_pleaseEnterYourLastName,
      ls_pleaseSelectYourCity,
      ls_selectYourCity,
    } = localizedStrings;
    // editProfile
    const uploadVehicleImage = {
      name: selectedvehicleimage[0].fileName,
      type: selectedvehicleimage[0].type,
      uri:
        Platform.OS === 'android'
          ? selectedvehicleimage[0].uri
          : selectedvehicleimage[0].uri.replace('file://', ''), // to test on iOS
    };
    const response = await getData();

    console.log(uploadVehicleImage, 'uploadVehicleImage');
    const params = {
      userId: response?.userInfo?.userId,
      profile_image: uploadVehicleImage,
    };
    console.log('fddsf', params);

    const formData = new FormData();
    for (const key in params) {
      formData.append(key, params[key]);
    }

    // https://stage.lexcarwashapp.com/mobile
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: URL.API_BASE_URL + 'editProfileImage',
      // headers: {
      //   ...data.getHeaders()
      // },
      headers: {
        'Content-Type': 'multipart/form-data', // Set content type explicitly
      },
      data: formData,
    };
    const languageKey = await AsyncStorage.getItem('selectedLanguage');
    console.log(config);
    // console.log("languageKey--", languageKey);
    if (languageKey) {
      config.headers['language'] = languageKey;
    }
    setloder(true);
    const responseapi = await axios.request(config);
    // console.log(responseapi);
    console.log(responseapi?.data);
    setloder(false);
    // const responseapi = await editProfileImage(params);
    const {success, message} = responseapi?.data;
    if (success) {
      showMessage({
        message: message,
        type: 'success',
      });

      setModalVisible2(false);
      getuserDate();
      // navigation.navigate('Profile');
    } else {
      // Alert.alert("", responseapi?.message, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: message,
        type: 'danger',
      });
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

  return (
    <ScrollView>
      {loder ? (
        <LodingScreen />
      ) : (
        <View style={{backgroundColor: ColorPath.white}}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            colors={['#0E2F52', '#143456A3']}
            style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text
              style={{
                color: 'white',
                fontSize: 20,
                marginTop: 60,
                marginBottom: 10,
              }}>
              {editaccount}
            </Text>
            <Modal isVisible={isModalVisiblem} backdropColor="#D9D9D9">
              <View style={styles.modalStyle}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text>{ls_pleaseupdateProfile}</Text>
                </View>

                {/* <Text style={styles.modalText}>{ls_deleteTitle}? </Text>
          <Text style={styles.modalText2}>{ls_deleteMessage}</Text> */}

                <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TouchableOpacity
                      style={styles.buttonContainerModal1}
                      onPress={() => {
                        setModalVisiblem(false);
                        // props.navigation.navigate('Premium');
                        // navigation.navigate('OrderDetailScreen')
                      }}>
                      <Text style={styles.buttonTextModal1}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{flex: 1}}>
                    <TouchableOpacity
                      style={styles.buttonContainerModal}
                      onPress={() => {
                        handleUpdateProfile(false);
                        // props.navigation.navigate('Premium');
                        // navigation.navigate('OrderDetailScreen')
                      }}>
                      <Text style={styles.buttonTextModal}>Okay</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
            <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
              <View style={styles.modalStyle}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <TouchableOpacity onPress={() => hendletoselectimagecamera()}>
                    <Image
                      style={{height: 50, width: 80}}
                      source={require('../assets/images/camera_icon.png')}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => hendletoselectimage()}>
                    <Image
                      style={{height: 50, width: 50}}
                      source={require('../assets/images/gallery.png')}
                    />
                  </TouchableOpacity>
                </View>

                {/* <Text style={styles.modalText}>{ls_deleteTitle}? </Text>
          <Text style={styles.modalText2}>{ls_deleteMessage}</Text> */}

                <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TouchableOpacity
                      style={styles.buttonContainerModal1}
                      onPress={() => {
                        setModalVisible(false);
                        // props.navigation.navigate('Premium');
                        // navigation.navigate('OrderDetailScreen')
                      }}>
                      <Text style={styles.buttonTextModal1}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                  {/* <View style={{flex: 1}}>
              <TouchableOpacity
                style={styles.buttonContainerModal}
                onPress={() => {
                  handleDeleteOkPress(false);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal}>Okay</Text>
              </TouchableOpacity>
            </View> */}
                </View>
              </View>
            </Modal>
            <Modal isVisible={isModalVisible2} backdropColor="#D9D9D9">
              <View style={styles.modalStyle}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  {/* <TouchableOpacity onPress={() => hendletoselectimagecamera()}>
                    <Image
                      style={{height: 50, width: 80}}
                      source={require('../assets/images/camera_icon.png')}
                    />
                  </TouchableOpacity> */}
                  {selectedvehicleimage?.length > 0 && (
                    <Image
                      style={{
                        height: 95,
                        width: 110,
                        borderRadius: 10,
                        justifyContent: 'center',
                      }}
                      source={
                        selectedvehicleimage[0]?.uri
                          ? {uri: selectedvehicleimage[0]?.uri}
                          : require('../assets/images/camera_icon.png')
                      }
                      // source={{
                      //   uri:
                      //     Platform.OS === 'android'
                      //       ? selectedvehicleimage[0]?.uri?.replace('file://', '')
                      //       : selectedvehicleimage[0]?.uri,
                      // }}
                    />
                  )}
                </View>

                {/* <Text>{selectedvehicleimageuri}</Text> */}
                {/* <Text style={styles.modalText}>{ls_deleteTitle}? </Text>
          <Text style={styles.modalText2}>{ls_deleteMessage}</Text> */}

                <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TouchableOpacity
                      style={styles.buttonContainerModal1}
                      onPress={() => {
                        setModalVisible2(false);
                        // props.navigation.navigate('Premium');
                        // navigation.navigate('OrderDetailScreen')
                      }}>
                      <Text style={styles.buttonTextModal1}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{flex: 1}}>
                    <TouchableOpacity
                      style={styles.buttonContainerModal}
                      onPress={() => {
                        handleUpdateProfileImg(false);
                        // props.navigation.navigate('Premium');
                        // navigation.navigate('OrderDetailScreen')
                      }}>
                      <Text style={styles.buttonTextModal}>Okay</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
            <View>
              <Image
                style={{
                  height: s(100),
                  width: s(100),
                  margin: 10,
                  borderRadius: 50,
                }}
                source={
                  UserData?.pimage
                    ? {uri: URL?.API_BASE_URL_WEB + UserData?.pimage}
                    : require('../assets/images/profile_img.png')
                }
              />
              <TouchableOpacity
                style={{
                  height: s(30),
                  width: s(30),
                  marginTop: -5,
                  alignSelf: 'flex-end',
                  // marginRight: 10,
                  padding: 20,
                }}
                onPress={() => setModalVisible(true)}>
                <Image
                  style={{
                    height: s(30),
                    width: s(30),
                    marginTop: -45,
                    alignSelf: 'flex-end',
                    marginRight: 10,
                  }}
                  source={require('../assets/images/camera_icon.png')}
                />
              </TouchableOpacity>
            </View>

            <Text style={{color: 'white', fontSize: 19, marginTop: 1}}>
              {UserData?.firstName} {UserData?.lastName}
            </Text>
            <Text style={{color: 'white', fontSize: 14, marginBottom: 15}}>
              {UserData?.email}
            </Text>
          </LinearGradient>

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
                  width: selectedLanguage == 'sp' ? 75 : 75,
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
                  value={UserDataEdit?.firstName}
                  onChangeText={e => hendletochange('firstName', e)}
                  style={{marginLeft: 5, marginRight: 30}}
                  placeholder={ls_firstName}
                />
              </View>
            </View>

            <View style={styles.edittextStyle2}>
              <Text
                style={{
                  width: selectedLanguage == 'sp' ? 75 : 75,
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
                  value={UserDataEdit?.lastName}
                  onChangeText={e => hendletochange('lastName', e)}
                  style={{marginLeft: 5, marginRight: 30}}
                  placeholder={ls_lastName}
                />
              </View>
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'sp' ? 135 : 75,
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
                editable={false}
                value={UserDataEdit?.userName}
                style={styles.inputField}
                placeholder={ls_userName}
              />
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'sp' ? 135 : 45,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {ls_Emails}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
                source={require('../assets/images/mail_icon.png')}
              />
              <TextInput
                editable={false}
                value={UserDataEdit?.email}
                style={styles.inputField}
                placeholder={ls_Emails}
              />
            </View>
          </View>

          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'sp' ? 125 : 105,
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
              <Image
                style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
                source={require('../assets/images/mail_icon.png')}
              />
              <TextInput
                editable={false}
                value={UserDataEdit?.mobile}
                style={styles.inputField}
                placeholder={ls_mobileNumber}
              />
            </View>
          </View>

          {/* <View style={styles.edittextStyle}>
            <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Select City</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/city_icon.png')} />
              <TextInput value={UserDataEdit?.cityName} onChangeText={e => hendletochange("cityName", e)} style={styles.inputField} placeholder="Enter your city" />
            </View></View> */}
          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'sp' ? 155 : 105,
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
              }}
              save="key"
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
          <View style={styles.edittextStyle}>
            <Text
              style={{
                width: selectedLanguage == 'sp' ? 115 : 85,
                marginLeft: 15,
                marginTop: -10,
                backgroundColor: ColorPath.white,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 500,
                color: ColorPath.black,
              }}>
              {' '}
              {ls_Languages}
            </Text>
            <SelectList
              setSelected={val => setSelectedlan(val)}
              data={language}
              dropdownStyles={styles.dropdown}
              boxStyles={{
                paddingLeft: 35,
                borderColor: ColorPath.gray_outline,
                borderWidth: 0,
              }}
              save="key"
              value={selectedLan}
              defaultValue={selectedLan}
              defaultOption={selectedLan2}
              placeholder={ls_Languages}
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
              source={require('../assets/images/language.png')}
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
                  <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Select City</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/city_icon.png')} />

                    <Text style={styles.inputField2}>{selectedCity?.Name ? selectedCity?.Name : "Select City"}</Text>
                    
                  </View></View>
              </TouchableOpacity>

            }

          /> */}

          {/* <View style={styles.edittextStyle}>
            <Text style={{ width: 30, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Pin</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/lock_icon.png')} />
              <TextInput editable={false} style={styles.inputField} placeholder="Enter pin" />
            </View></View>

          <View style={styles.edittextStyle}>
            <Text style={{ width: 80, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Confirm Pin</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/lock_icon.png')} />
              <TextInput editable={false} placeholder="Enter confirm pin" />
            </View></View> */}

          <TouchableOpacity
            onPress={() => {
              // handleUpdateProfile();
              setModalVisiblem(true);
            }}
            style={{
              margin: 5,
              backgroundColor: ColorPath.darkblue,
              height: 53,
              marginLeft: 20,
              marginRight: 20,
              borderRadius: 10,
              marginTop: 20,
            }}>
            <Text
              style={{
                color: ColorPath.white,
                fontWeight: 500,
                textAlign: 'center',
                marginTop: 15,
              }}>
              Save
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

export default EditProfileScreen;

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
  },
  inputField2: {
    paddingTop: 12,
    paddingBottom: 12,
    marginLeft: 5,
    marginRight: 30,
  },
  modalStyle: {
    // flex: 1,
    backgroundColor: '#FFFFFF',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: 20,
    // padding: 20,

    paddingTop: 20,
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
    marginBottom: 15,
  },

  buttonTextModal: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonTextModal1: {
    color: '#0E2F52',
    fontWeight: 'bold',
    fontSize: 18,
  },

  buttonContainerModal: {
    // flexDirection: 'row',
    backgroundColor: '#0E2F52',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    // alignSelf: 'flex-start',
    marginTop: 40,
    marginBottom: 10,

    shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: {width: 1, height: 1},
    margin: 'auto',
    marginLeft: 7,
  },
  buttonContainerModal1: {
    // flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: '50%',
    margin: 'auto',
    // alignSelf: 'flex-start',
    marginTop: 40,
    marginBottom: 10,
    marginLeft: 50,

    shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: {width: 1, height: 1},
    borderWidth: 1,
    borderColor: '#0E2F52',
    margin: 'auto',
    marginLeft: 7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonText1: {
    color: '#0E2F52',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
