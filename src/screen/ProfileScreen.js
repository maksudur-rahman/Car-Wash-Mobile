import LinearGradient from 'react-native-linear-gradient';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {getData, getProfile} from '../services/servicesm';
import {localizedStrings} from '../localization/Locale';
import {useEffect, useState} from 'react';
import LodingScreen from './LodingScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StackActions} from '@react-navigation/native';
import Modal from 'react-native-modal';
import {URL} from '../services/url';
import ImagePicker, {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';
const {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  PermissionsAndroid,
  Platform,
} = require('react-native');

const ProfileScreen = ({navigation}) => {
  const nextClick = () => {
    navigation.navigate('EditProfileScreen');
  };

  const [UserData, setUserData] = useState({});
  const [loder, setloder] = useState(false);
  const [LanguageNow, setLanguageNow] = useState('');

  console.log(LanguageNow);

  useEffect(() => {
    navigation.addListener('focus', () => {
      getuserDate();
    });

    return () => {};
  }, []);

  const {
    ls_bookService,
    ls_deleteTitle,
    ls_deleteMessage,
    ls_cancel,
    ls_ok,
    ls_edits,
    ls_Languages,
    ls_Logoutdis,
    ls_Logout,
    ls_Addresss,
    ls_Mobiles,
    ls_Emails,
    ls_names,
    ls_Photo,
    ls_camera,
  } = localizedStrings;

  const getuserDate = async () => {
    setloder(true);
    const response = await getData();

    const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');

    setLanguageNow(selectedLanguage);
    const params = {
      userId: response?.userInfo?.userId,
    };
    const responseapi = await getProfile(params);

    console.log(responseapi);
    setloder(false);
    if (responseapi?.success) {
      setUserData(responseapi?.profile);
    }
  };

  const [selectedvehicleimage, setSelectedvehicleimage] = useState([]);
  const [selectedvehicleimageuri, setSelectedvehicleimageuri] = useState('');
  // console.log(selectedvehicleimage);
  // console.log(selectedvehicleimage[0]?.uri);
  const [isModalVisible3, setModalVisible3] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);

  const handleUpdateProfileImg = async () => {
    const {
      ls_pleaseEnterYourFirstName,
      ls_pleaseEnterYourLastName,
      ls_pleaseSelectYourCity,
      ls_selectYourCity,
    } = localizedStrings;
    // editProfile
    setloder(true);
    setModalVisible2(false);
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

    // console.log("languageKey--", languageKey);
    if (languageKey) {
      config.headers['language'] = languageKey;
    }
    setloder(true);
    const responseapi = await axios.request(config);
    setloder(false);
    setModalVisible2(true);
    // console.log(responseapi);
    console.log(responseapi?.data);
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
    console.log(granted);

    if (granted) {
      // Permission granted, now you can proceed with accessing the photo library
    } else {
      showMessage({
        message: ls_Photo,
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
      console.log(err);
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
  const hendletoback = async () => {
    // navigation.goBack()
    AsyncStorage.clear();

    setModalVisible3(false);
    localizedStrings.setLanguage('es-HN');
    await AsyncStorage.setItem('selectedLanguage', 'es-HN');
    // props.navigation.navigate('logOutScreen');
    setTimeout(() => {
      navigation.dispatch(StackActions.replace('LogOut'));
    }, 500);
  };

  const hendletoback2 = () => {
    navigation.goBack();
  };
  const {
    ls_profile,
    ls_firstName,
    ls_lastName,
    ls_updateProfile,
    ls_resetPin,
    ls_search,
  } = localizedStrings;
  return (
    <ScrollView>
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

      <Modal isVisible={isModalVisible3} backdropColor="#D9D9D9">
        <View style={styles.modalStyle}>
          {/* <Image
            style={{
              height: 107,
              width: 107,
              borderColor: 'red',
              borderWidth: 5,
              borderRadius: 50,
              backgroundColor: 'red',
              padding: 5,
            }}
            source={require('../assets/images/logout.png')}
          /> */}

          <Text style={styles.modalText}>{ls_Logout} </Text>
          <Text style={styles.modalText2}>{ls_Logoutdis}</Text>

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1}}>
              <TouchableOpacity
                style={styles.buttonContainerModal1}
                onPress={() => {
                  setModalVisible3(false);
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
                  hendletoback(false);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {loder ? (
        <LodingScreen />
      ) : (
        <View>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            colors={['#0E2F52', '#143456A3']}
            style={{justifyContent: 'center', alignItems: 'center'}}>
            <View style={{display: 'flex', flex: 1, flexDirection: 'row'}}>
              <View style={styles.backarrow}>
                {
                  <TouchableOpacity
                    onPress={() => {
                      hendletoback2();
                    }}>
                    <Image
                      style={{
                        height: 20,
                        width: 20,
                        alignItems: 'center',
                        marginTop: 45,
                      }}
                      source={require('../assets/images/arrow.png')}
                    />
                  </TouchableOpacity>
                }
              </View>

              <View style={styles.mid}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: 20,
                    marginTop: 60,
                    marginBottom: 10,
                  }}>
                  {ls_profile}
                </Text>
              </View>
              <View style={styles.last}>
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible3(true);
                  }}>
                  <Image
                    style={{
                      height: 25,
                      width: 25,
                      alignItems: 'center',
                      marginTop: 45,
                      marginRight: 5,
                    }}
                    source={require('../assets/images/logout.png')}
                  />
                </TouchableOpacity>
                {/* <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/Shape.png')} /> */}
              </View>
            </View>

            {/* <Text style={{ color: 'white', fontSize: 20, marginTop: 60, marginBottom: 10 }}>My Account</Text> */}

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

              {/* <Image style={{
                height: s(30),
                width: s(30),
                marginTop: -45,
                alignSelf: 'flex-end',
                marginRight: 10

              }} source={require('../assets/images/camera_icon.png')} /> */}
            </View>

            <Text style={{color: 'white', fontSize: 19, marginTop: 1}}>
              {UserData?.firstName} {UserData?.lastName}
            </Text>
            <Text style={{color: 'white', fontSize: 14, marginBottom: 15}}>
              {UserData?.email}
            </Text>
          </LinearGradient>

          <View style={styles.cardStyle}>
            <View style={{flexDirection: 'row'}}>
              <Text
                style={{
                  color: ColorPath.gray,
                  marginLeft: 20,
                  marginTop: 20,
                  marginRight: LanguageNow == 'en-IN' ? 28 : 61,
                  marginBottom: 10,
                }}>
                {ls_names}
              </Text>
              <Text
                style={{
                  color: ColorPath.black,
                  marginLeft: 20,
                  marginTop: 20,
                  marginBottom: 10,
                  marginRight: 100,
                }}>
                {UserData?.firstName} {UserData?.lastName}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <Text
                style={{
                  color: ColorPath.gray,
                  marginLeft: 20,
                  marginTop: 20,
                  marginRight: LanguageNow == 'en-IN' ? 30 : 0,
                  marginBottom: 10,
                }}>
                {ls_Emails}
              </Text>
              <Text
                style={{
                  color: ColorPath.black,
                  marginLeft: 20,
                  marginTop: 20,
                  marginBottom: 10,
                  marginRight: 100,
                }}>
                {UserData?.email}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <Text
                style={{
                  color: ColorPath.gray,
                  marginLeft: 20,
                  marginTop: 20,
                  marginRight: LanguageNow == 'en-IN' ? 30 : 78,
                  marginBottom: 10,
                }}>
                {ls_Mobiles}
              </Text>
              <Text
                style={{
                  color: ColorPath.black,
                  marginLeft: 13,
                  marginTop: 20,
                  marginBottom: 10,
                  marginRight: 100,
                }}>
                {UserData?.mobile}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <Text
                style={{
                  color: ColorPath.gray,
                  marginLeft: 20,
                  marginTop: 20,
                  marginRight: LanguageNow == 'en-IN' ? 32 : 76,
                  marginBottom: 10,
                }}>
                {ls_Addresss}
              </Text>
              <Text
                style={{
                  color: ColorPath.black,
                  marginLeft: 3,
                  marginTop: 20,
                  marginBottom: 10,
                  marginRight: 100,
                }}>
                {/* Captain Jean PICARD, 52 Rue Des Fleurs,  */}

                {UserData?.cityName}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <Text
                style={{
                  color: ColorPath.gray,
                  marginLeft: 20,
                  marginTop: 20,
                  marginRight: LanguageNow == 'en-IN' ? 27 : 95,
                  marginBottom: 10,
                }}>
                {ls_Languages}
              </Text>
              <Text
                style={{
                  color: ColorPath.black,
                  marginTop: 20,
                  marginBottom: 10,
                  marginRight: 100,
                }}>
                {LanguageNow == 'es-HN' ? 'Spanish' : 'English'}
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
            onPress={() => nextClick()}>
            <Text
              style={{
                color: ColorPath.white,
                fontWeight: 500,
                textAlign: 'center',
                marginTop: 13,
              }}>
              {ls_edits}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  cardStyle: {
    height: s(270),
    width: '100',
    margin: s(17),
    borderRadius: s(10),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
  },
  backarrow: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  mid: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  last: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  itemCardStyle: {
    height: s(50),
    width: '100',
    marginHorizontal: s(13),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
    marginBottom: 5,
    marginTop: 5,

    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  itemCardStyle2: {
    height: s(50),
    width: '100',
    marginHorizontal: s(13),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
    marginBottom: 5,
    marginTop: 5,
    marginTop: s(15),

    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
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
    marginTop: 10,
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
    width: '90%',
    // alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,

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
