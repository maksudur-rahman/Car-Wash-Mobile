import {
  Button,
  Linking,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderTwo from '../Component/HeaderTwo';
import {TextInput} from 'react-native';
import {Image} from 'react-native';
import ColorPath from '../assets/ColorPath';
import {s} from 'react-native-size-matters';
import {ScrollView} from 'react-native';
import {
  addVehicle,
  editVehicle,
  getData,
  vehicleSize,
  viewVehicle,
} from '../services/servicesm';
import PickerModal from 'react-native-picker-modal-view';
import {TouchableOpacity} from 'react-native';
import {localizedStrings} from '../localization/Locale';
import Permissions, {
  check,
  request,
  PERMISSIONS,
  RESULTS,
} from 'react-native-permissions';
import ImagePicker, {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import {showMessage} from 'react-native-flash-message';
import {SelectList} from 'react-native-dropdown-select-list';
import axios from 'axios';
import Modal from 'react-native-modal';
import {Picker} from '@react-native-picker/picker';
import {URL} from '../services/url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LodingScreen from './LodingScreen';
const AddVehicle = ({navigation, route}) => {
  const [vehicleDeatisls, setvehicleDeatisls] = useState({});
  const [selected, setSelected] = React.useState('');
  const [selectedyear, setSelectedyear] = React.useState('');
  const [selectedfuel, setSelectedfuel] = React.useState('');
  const [selectedwashing, setSelectedwashing] = React.useState('');
  const [vehiclesizeList, setvehiclesizeList] = useState([]);
  const [yearsList, setyearsList] = useState([]);
  const [loder, setloder] = useState(false);
  const [selectedVehicleSize, setSelectedVehicleSize] = useState(null);
  const [selectedFuelType, setSelectedFuelType] = useState(null);
  const [selecteddefalteyear, setSelecteddefalteyear] = useState(null);
  const [selectedwashingtype, setSelectedwashingtype] = useState(null);
  const [selectedvehicleimage, setSelectedvehicleimage] = useState([]);
  const [selectedvehicleimageuri, setSelectedvehicleimageuri] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const vehicleInfo = route?.params?.vehicleInfo;
  const [loader, setLoader] = useState(false);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  console.log(selectedyear);
  console.log(vehicleDeatisls);

  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const [isProfileEditable, setIsProfileEditable] = useState(true);
  const {
    ls_addVehicle,
    ls_updateVehicle,
    ls_vehicleBrand,
    ls_vehicleColor,
    ls_vehicleModel,
    ls_vehicleYear,
    ls_licensePlate,
    ls_selectFuelType,
    ls_uploadVehicleImage,
    ls_engineSize,
    ls_selectVehicleSize,

    ls_diesel,
    ls_cng,
    ls_howOftenDetailYourCar,
    ls_onceAWeek,
    ls_onceEveryTwoWeeks,
    ls_washingfr,
    ls_addvehiclesave,
    ls_camera,
    ls_Photo,
  } = localizedStrings;

  const data = [
    {key: '1', value: 'Mobiles', disabled: true},
    {key: '2', value: 'Appliances'},
    {key: '3', value: 'Cameras'},
    {key: '4', value: 'Computers', disabled: true},
    {key: '5', value: 'Vegetables'},
    {key: '6', value: 'Diary Products'},
    {key: '7', value: 'Drinks'},
  ];

  const fuelTypes = [
    {
      Id: 1,
      Name: ls_diesel,
      Value: ls_diesel,
      key: 1,
      value: ls_diesel,
    },
    {
      Id: 2,
      Name: ls_cng,
      Value: ls_cng,
      key: 2,
      value: ls_cng,
    },
  ];

  const serviceFrequencies = [
    {
      Id: 1,
      Name: ls_onceAWeek,
      Value: ls_onceAWeek,
      key: 1,
      value: ls_onceAWeek,
    },
    {
      Id: 2,
      Name: ls_onceEveryTwoWeeks,
      Value: ls_onceEveryTwoWeeks,
      key: 2,
      value: ls_onceEveryTwoWeeks,
    },
  ];

  const selectedServiceFrequency = {
    Id: -1,
    Name: ls_howOftenDetailYourCar,
    Value: ls_howOftenDetailYourCar,
  };
  // Function to handle city selection
  const handleSelectVehicleSize = city => {
    setSelectedVehicleSize(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectVehicleSizeClose = () => {
    // Handle any logic you need when the modal is closed
  };

  // fuel type
  const handleSelectFuelType = city => {
    setSelectedFuelType(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectFuelTypeClose = () => {
    // Handle any logic you need when the modal is closed
  };
  // WASHING type
  const handleSelectwashingtype = city => {
    setSelectedwashingtype(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectwashingtypeClose = () => {
    // Handle any logic you need when the modal is closed
  };

  const hendletochange = (name, value) => {
    setvehicleDeatisls({...vehicleDeatisls, [name]: value});
  };
  console.log(vehicleInfo);
  useEffect(() => {
    // vehicleSize
    getuserDate();

    if (vehicleInfo) {
      // vehicleInfo

      console.log(vehicleInfo);

      const predata = vehicleInfo;
      predata.year = predata.year.toString();
      predata.brand = predata.vehicleBrand;

      setvehicleDeatisls(predata);

      // setVehicleState({
      //     ...vehicleInfo,
      //     year: vehicleInfo?.year.toString() // Convert newYear to string
      //   });
      setSelectedVehicleSize({
        Id: vehicleInfo?.vehicleSize.id,
        Name: vehicleInfo?.vehicleSize.name,
        Value: vehicleInfo?.vehicleSize.name,
        key: vehicleInfo?.vehicleSize.id,
        value: vehicleInfo?.vehicleSize.name,
      });
      setSelecteddefalteyear({
        Id: predata.year,
        Name: predata.year,
        Value: predata.year,
        key: predata.year,
        value: predata.year,
      });

      setSelected(vehicleInfo?.vehicleSize.name);

      const selectedFuelType = fuelTypes.find(
        item => item.Id == vehicleInfo?.fuelType,
      );

      setSelectedFuelType(selectedFuelType);
      console.log(vehicleInfo?.oftencarDetail);
      if (vehicleInfo?.oftencarDetail) {
        const selectedServiceFrequency = serviceFrequencies.find(
          item => item.key == vehicleInfo?.oftencarDetail,
        );
        setSelectedwashingtype(selectedServiceFrequency);
        // infoObj.selectedServiceFrequency = selectedServiceFrequency;
      }
    }

    return () => {};
  }, []);

  const getuserDate = async () => {
    setloder(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    const responseapi = await vehicleSize(params);
    //  viewVehicle
    setloder(false);

    const vehicleSizes = responseapi?.vehicleSize.map(item => ({
      Id: item.id,
      Name: item.vehicleSizename,
      Value: item.vehicleSizename,
      key: item.id,
      value: item.vehicleSizename,
    }));
    setvehiclesizeList(vehicleSizes);

    const years2 = [];

    for (let i = currentYear - 90; i <= currentYear; i++) {
      years2.push({
        Id: i,
        Name: i,
        Value: i,
        key: i,
        value: i,
      });
    }
    const years = years2?.reverse();

    console.log(years, 'years');

    setyearsList(years);

    return true;
  };

  const [locationPermission, setLocationPermission] = useState(null);

  useEffect(() => {
    check(PERMISSIONS.IOS.READ_EXTERNAL_STORAGE)
      .then(result => {
        setLocationPermission(result);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);
  const requestPermission = async () => {
    try {
      // Request permission to access photos
      const response = await Permissions.request('photo');

      //   this.setState({ photoPermission: response });
    } catch (error) {
      console.log(error.message);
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
      // Linking.openSettings();
      // Permission denied, handle this scenario
      // Por favor, permita el acceso a su foto.
      // Por favor, permita el acceso a su cámara
      showMessage({
        message: ls_camera,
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
    const result = await launchCamera(options);

    if (result?.assets) {
      setSelectedvehicleimageuri(result?.assets[0]?.fileName);
      setSelectedvehicleimage(result?.assets);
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

  const isValidYear = year => {
    const pattern = /^\d{4}$/;
    return pattern.test(year);
  };

  const hendleToaddVehicle = async () => {
    try {
      const {
        ls_pleaseSelectVehicleSize,
        ls_pleaseEnterVehicleBrand,
        ls_pleaseEnterVehicleModel,
        ls_pleaseEnterVehicleColor,
        ls_pleaseEnterValidVehicleYear,
        ls_pleaseEnterLicensePlate,
        ls_pleaseSelectFuelType,
        ls_pleaseUploadVehicleImage,
        ls_selectVehicleSize,
        ls_selectFuelType,
        ls_howOftenDetailYourCar,
      } = localizedStrings;

      if (!selected) {
        showMessage({
          message: ls_pleaseSelectVehicleSize,
          type: 'danger',
        });
      } else if (!vehicleDeatisls?.brand) {
        showMessage({
          message: ls_pleaseEnterVehicleBrand,
          type: 'danger',
        });
      } else if (!vehicleDeatisls?.modal) {
        showMessage({
          message: ls_pleaseEnterVehicleModel,
          type: 'danger',
        });
      } else if (!selectedyear) {
        showMessage({
          message: ls_pleaseEnterValidVehicleYear,
          type: 'danger',
        });
      } else if (!vehicleDeatisls?.licensePlate) {
        showMessage({
          message: ls_pleaseEnterLicensePlate,
          type: 'danger',
        });
      } else if (!selectedfuel) {
        showMessage({
          message: ls_pleaseSelectFuelType,
          type: 'danger',
        });
      }
      //   else if (!selectedFuelType.Name) {
      //     showMessage({
      //         message:  ls_pleaseSelectFuelType,
      //         type: "danger",
      //       });
      //   }
      else if (selectedvehicleimage.length == 0) {
        showMessage({
          message: ls_pleaseUploadVehicleImage,
          type: 'danger',
        });
      } else {
        const uploadVehicleImage = {
          name: selectedvehicleimage[0].fileName,
          type: selectedvehicleimage[0].type,
          uri:
            Platform.OS === 'android'
              ? selectedvehicleimage[0].uri
              : selectedvehicleimage[0].uri.replace('file://', ''), // to test on iOS
        };

        const response = await getData();

        const formData = new FormData();

        const foundObject = vehiclesizeList.find(item => item.key === selected);
        let params = {
          userId: response?.userInfo?.userId,
          vehicleType: foundObject.Id,
          brand: vehicleDeatisls?.brand,
          modal: vehicleDeatisls?.modal,
          color: vehicleDeatisls?.color,
          year: selectedyear,
          licensePlate: vehicleDeatisls?.licensePlate,
          fuelType: selectedfuel,
          engineSize: vehicleDeatisls?.engineSize.trim(),
          'vehicleImg[]': uploadVehicleImage,
        };
        if (selectedwashing) {
          params['oftencarDetail'] = selectedwashing;
        }
        // selectedwashing
        for (const key in params) {
          formData.append(key, params[key]);
        }
        const languageKey = await AsyncStorage.getItem('selectedLanguage');

        // console.log("languageKey--", languageKey);

        // https://stage.lexcarwashapp.com/mobile
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: URL.API_BASE_URL + 'addVehicle',
          // headers: {
          //   ...data.getHeaders()
          // },
          headers: {
            'Content-Type': 'multipart/form-data', // Set content type explicitly
          },
          data: formData,
        };
        if (languageKey) {
          config.headers['language'] = languageKey;
        }
        setLoader(true);
        const responseapi = await axios.request(config);
        setLoader(false);
        //   const responseapi = await addVehicle(formData)

        const {success, message} = responseapi?.data;

        if (success) {
          const {getParam, pop} = navigation;

          // const refreshCallback = getParam(
          //   "refreshCallback",
          //   null
          // );

          // if (refreshCallback) {
          // Navigating back
          pop();

          // Refreshing vehicle list
          //   await refreshCallback();

          // Success Toast
          //   showToast(message);
          showMessage({
            message: message,
            type: 'success',
          });
          // }
        } else {
          showMessage({
            message: message,
            type: 'danger',
          });
        }
      }
    } catch (error) {
      console.error('Axios request failed:', error);
      // Handle the error here
    }
  };
  const hendleToUpdateVehicle = async () => {
    const {
      ls_updateVehicle,
      ls_addVehicle,
      ls_pleaseSelectVehicleSize,
      ls_pleaseEnterVehicleBrand,
      ls_pleaseEnterVehicleModel,
      ls_pleaseEnterVehicleColor,
      ls_pleaseEnterValidVehicleYear,
      ls_pleaseEnterLicensePlate,
      ls_pleaseSelectFuelType,
      ls_pleaseUploadVehicleImage,
      ls_selectVehicleSize,
      ls_selectFuelType,
      ls_howOftenDetailYourCar,
    } = localizedStrings;

    if (!selected) {
      showMessage({
        message: ls_pleaseSelectVehicleSize,
        type: 'danger',
      });
    } else if (!vehicleDeatisls?.brand) {
      showMessage({
        message: ls_pleaseEnterVehicleBrand,
        type: 'danger',
      });
    } else if (!vehicleDeatisls?.modal) {
      showMessage({
        message: ls_pleaseEnterVehicleModel,
        type: 'danger',
      });
    } else if (!isValidYear(vehicleDeatisls?.year)) {
      showMessage({
        message: ls_pleaseEnterValidVehicleYear,
        type: 'danger',
      });
    } else if (!vehicleDeatisls?.licensePlate) {
      showMessage({
        message: ls_pleaseEnterLicensePlate,
        type: 'danger',
      });
    } else if (!selectedfuel) {
      showMessage({
        message: ls_pleaseSelectFuelType,
        type: 'danger',
      });
    }
    //   else if (!selectedFuelType.Name) {
    //     showMessage({
    //         message:  ls_pleaseSelectFuelType,
    //         type: "danger",
    //       });
    //   }
    // else if (selectedvehicleimage.length == 0) {
    //     showMessage({
    //         message: ls_pleaseUploadVehicleImage,
    //         type: "danger",
    //     });
    // }
    else {
      const response = await getData();
      console.log('selectedyear');
      const foundObject = vehiclesizeList.find(item => item.key === selected);
      console.log(selectedyear);
      let params = {
        userId: response?.userInfo?.userId,
        vehicleType: foundObject.Id,
        vehicleId: vehicleDeatisls?.vehicleId,
        brand: vehicleDeatisls?.brand,
        modal: vehicleDeatisls?.modal,
        color: vehicleDeatisls?.color,
        year: selectedyear,
        licensePlate: vehicleDeatisls?.licensePlate,
        fuelType: selectedfuel,
        engineSize: vehicleDeatisls?.engineSize.trim(),
      };

      // let params = {
      //     userId: response?.userInfo?.userId,
      //     vehicleType: foundObject.Id,
      //     brand: vehicleDeatisls?.brand,
      //     modal: vehicleDeatisls?.modal,
      //     color: vehicleDeatisls?.color,
      //     year: vehicleDeatisls?.year,
      //     licensePlate: vehicleDeatisls?.licensePlate,
      //     fuelType: selectedfuel,
      //     engineSize: vehicleDeatisls?.engineSize.trim(),
      //     "vehicleImg[]": uploadVehicleImage
      // };

      if (selectedvehicleimage?.length > 0) {
        const uploadVehicleImage = {
          name: selectedvehicleimage[0].fileName,
          type: selectedvehicleimage[0].type,
          uri:
            Platform.OS === 'android'
              ? selectedvehicleimage[0].uri
              : selectedvehicleimage[0].uri.replace('file://', ''), // to test on iOS
        };

        params['vehicleImg[]'] = uploadVehicleImage;
      }
      // if (
      //     selectedwashingtype.Name
      // ) {
      //     params["oftencarDetail"] =
      //         selectedwashingtype.Name;
      // }

      if (selectedwashing) {
        params['oftencarDetail'] = selectedwashing;
      }

      const formData = new FormData();

      for (const key in params) {
        formData.append(key, params[key]);
      }

      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: URL?.API_BASE_URL + 'editVehicle',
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
      setLoader(true);
      const responseapi = await axios.request(config);
      setLoader(false);
      //   const responseapi = await addVehicle(formData)

      const {success, message} = responseapi?.data;
      // const responseapi = await editVehicle(params)

      // const { success, message } = responseapi;

      if (success) {
        const {getParam, pop} = navigation;

        // const refreshCallback = getParam(
        //   "refreshCallback",
        //   null
        // );

        // if (refreshCallback) {
        // Navigating back
        pop();

        // Refreshing vehicle list
        //   await refreshCallback();

        // Success Toast
        //   showToast(message);
        showMessage({
          message: message,
          type: 'success',
        });
        // }
      } else {
        showMessage({
          message: message,
          type: 'danger',
        });
      }
    }
  };
  return (
    <View style={{backgroundColor: ColorPath.white}}>
      <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
        <View style={styles.modalStyle}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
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
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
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
      <HeaderTwo
        nav={navigation}
        title={vehicleInfo ? ls_updateVehicle : ls_addVehicle}
        bpress={true}
      />
      {loader && <LodingScreen />}

      <ScrollView style={{backgroundColor: ColorPath.white, marginBottom: 120}}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            style={{
              height: s(100),
              width: s(100),
              margin: 10,
              borderRadius: 50,
            }}
            source={
              selectedvehicleimage[0]?.uri
                ? {uri: selectedvehicleimage[0]?.uri}
                : vehicleDeatisls?.vehicleImg
                ? {uri: vehicleDeatisls?.vehicleImg}
                : require('../assets/images/imageupload.png')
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
              position: 'absolute',
              bottom: 0,
              right: 80,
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
        <View style={styles.edittextStyle}>
          <SelectList
            setSelected={val => setSelected(val)}
            data={vehiclesizeList}
            dropdownStyles={styles.dropdown}
            boxStyles={{paddingLeft: 35, borderColor: ColorPath.gray_outline}}
            save="key"
            // value={selected}

            // defaultValue={selected}
            defaultOption={selectedVehicleSize}
            placeholder={ls_selectVehicleSize}
          />
          <Image
            style={{
              width: 20,
              height: 20,
              marginBottom: 5,
              marginLeft: 10,
              position: 'absolute',
              top: 10,
            }}
            source={require('../assets/images/size.png')}
          />
        </View>

        {/* 
                <PickerModal
                    items={vehiclesizeList}
                    selected={selectedVehicleSize}
                    onSelected={handleSelectVehicleSize}
                    onClosed={handleSelectVehicleSizeClose}
                    disabled={!isProfileEditable}
                    backButtonDisabled
                    showToTopButton={true}
                    showAlphabeticalIndex={true}
                    autoGenerateAlphabeticalIndex={true}
                    searchPlaceholderText="Search vehicle size"
                    renderSelectView={(disabled, selected, showModal) =>
                        <TouchableOpacity onPress={showModal}>
                            <View style={styles.edittextStyle} >
                                
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/vehiclesize.png')} />

                                    <Text style={styles.inputField2}>{selectedVehicleSize?.Name ? selectedVehicleSize?.Name : "Select vehicle size"}</Text>
                                  
                                </View></View>
                        </TouchableOpacity>

                    }

                /> */}

        {/* <View style={styles.edittextStyle}>
                     
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/vehiclesize.png')} />
                        <TextInput value={vehicleDeatisls?.firstName} onChangeText={e => hendletochange("firstName", e)} style={{ marginLeft: 5, marginRight: 30 }} placeholder="Select vehicle size" />
                    </View>
                </View> */}
        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/truck.png')}
            />
            <TextInput
              value={vehicleDeatisls?.brand}
              onChangeText={e => hendletochange('brand', e)}
              style={styles?.inputs}
              placeholder={ls_vehicleBrand}
            />
          </View>
        </View>
        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/hatchback.png')}
            />
            <TextInput
              value={vehicleDeatisls?.modal}
              onChangeText={e => hendletochange('modal', e)}
              style={styles?.inputs}
              placeholder={ls_vehicleModel}
            />
          </View>
        </View>
        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/car5.png')}
            />
            <TextInput
              value={vehicleDeatisls?.color}
              onChangeText={e => hendletochange('color', e)}
              style={styles?.inputs}
              placeholder={ls_vehicleColor}
            />
          </View>
        </View>

        <View style={styles.edittextStyle}>
          <SelectList
            setSelected={val => setSelectedyear(val)}
            data={yearsList}
            dropdownStyles={styles.dropdown}
            boxStyles={{paddingLeft: 35, borderColor: ColorPath.gray_outline}}
            save="key"
            // value={selected}

            // defaultValue={selected}
            defaultOption={selecteddefalteyear}
            placeholder={ls_vehicleYear}
          />
          <Image
            style={{
              width: 20,
              height: 20,
              marginBottom: 5,
              marginLeft: 10,
              position: 'absolute',
              top: 10,
            }}
            source={require('../assets/images/caryear5.png')}
          />
        </View>
        {/* <View style={styles.edittextStyle}>
         
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/caryear5.png')}
            />
            <TextInput
              keyboardType="number-pad"
              maxLength={4}
              value={vehicleDeatisls?.year}
              onChangeText={e => hendletochange('year', e)}
              style={styles?.inputs}
              placeholder={ls_vehicleYear}
            />
          </View>
        </View> */}
        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/licanse-plate.png')}
            />
            <TextInput
              value={vehicleDeatisls?.licensePlate}
              onChangeText={e => hendletochange('licensePlate', e)}
              style={styles?.inputs}
              placeholder={ls_licensePlate}
            />
          </View>
        </View>

        <View style={styles.edittextStyle}>
          <SelectList
            setSelected={val => setSelectedfuel(val)}
            data={fuelTypes}
            dropdownStyles={styles.dropdown}
            boxStyles={{paddingLeft: 35, borderColor: ColorPath.gray_outline}}
            save="key"
            placeholder={ls_selectFuelType}
            defaultOption={selectedFuelType}
          />
          <Image
            style={{
              width: 20,
              height: 20,
              marginBottom: 5,
              marginLeft: 10,
              position: 'absolute',
              top: 10,
            }}
            source={require('../assets/images/fuel.png')}
          />
        </View>
        {/* <PickerModal
                    items={fuelTypes}
                    selected={selectedFuelType}
                    onSelected={handleSelectFuelType}
                    onClosed={handleSelectFuelTypeClose}
                    disabled={!isProfileEditable}
                    backButtonDisabled
                    showToTopButton={true}
                    showAlphabeticalIndex={true}
                    autoGenerateAlphabeticalIndex={true}
                    searchPlaceholderText="Search Fuel Type"
                    renderSelectView={(disabled, selected, showModal) =>
                        <TouchableOpacity onPress={showModal}>
                            <View style={styles.edittextStyle} > */}
        {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Select City</Text> */}
        {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/fuel.png')} />

                                    <Text style={styles.inputField2}>{selectedFuelType?.Name ? selectedFuelType?.Name : "Fuel Type"}</Text> */}
        {/* <TextInput value={UserDataEdit?.cityName} onChangeText={e => hendletochange("cityName", e)} style={styles.inputField} placeholder="Enter your city" /> */}
        {/* </View></View>
                        </TouchableOpacity>

                    }

                /> */}

        <View style={styles.edittextStyle}>
          {/* <Text style={{ width: 75, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>First Name</Text> */}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              source={require('../assets/images/enginesize.png')}
            />
            <TextInput
              keyboardType="number-pad"
              value={vehicleDeatisls?.engineSize}
              onChangeText={e => hendletochange('engineSize', e)}
              style={styles?.inputs}
              placeholder={ls_engineSize}
            />
          </View>
        </View>
        {/* <TouchableOpacity
          onPress={() => {
            setModalVisible(true);
           
          }}
          style={styles.edittextStyle}>
        
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
              // source={require('../assets/images/imageupload.png')}
              source={
                selectedvehicleimage[0]?.uri
                  ? {uri: selectedvehicleimage[0]?.uri}
                  : vehicleDeatisls?.vehicleImg
                  ? {uri: vehicleDeatisls?.vehicleImg}
                  : require('../assets/images/imageupload.png')
              }
            />
          
            <Text style={styles?.inputstest}>
              {selectedvehicleimageuri
                ? selectedvehicleimageuri
                : vehicleDeatisls?.vehicleImg
                ? vehicleDeatisls?.vehicleImg.substring(
                    vehicleDeatisls?.vehicleImg.lastIndexOf('/') + 1,
                  )
                : ls_uploadVehicleImage}
            </Text>
           
          </View>
        </TouchableOpacity> */}

        <View style={styles.edittextStyle}>
          <SelectList
            setSelected={val => setSelectedwashing(val)}
            data={serviceFrequencies}
            dropdownStyles={styles.dropdown}
            inputStyles={{borderColor: 'red'}}
            boxStyles={{paddingLeft: 35, borderColor: ColorPath.gray_outline}}
            save="key"
            defaultOption={selectedwashingtype}
            placeholder={ls_washingfr}
          />
          <Image
            style={{
              width: 20,
              height: 20,
              marginBottom: 5,
              marginLeft: 10,
              position: 'absolute',
              top: 10,
            }}
            source={require('../assets/images/washingvehicle.png')}
          />
        </View>
        {/*   <PickerModal
                    items={serviceFrequencies}
                    selected={selectedwashingtype}
                    onSelected={handleSelectwashingtype}
                    onClosed={handleSelectwashingtypeClose}
                    disabled={!isProfileEditable}
                    backButtonDisabled
                    showToTopButton={true}
                    showAlphabeticalIndex={true}
                    autoGenerateAlphabeticalIndex={true}
                    searchPlaceholderText="Search Frequency of washing the vehicle?"
                    renderSelectView={(disabled, selected, showModal) =>
                        <TouchableOpacity onPress={showModal}>
                            <View style={styles.edittextStyle} >
                                
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/washingvehicle.png')} />

                                    <Text style={styles.inputField2}>{selectedwashingtype?.Name ? selectedwashingtype?.Name : "Frequency of washing the vehicle?"}</Text>
                                   
                                </View></View>
                        </TouchableOpacity>

                    }

                /> */}

        <TouchableOpacity
          onPress={() => {
            vehicleInfo ? hendleToUpdateVehicle() : hendleToaddVehicle();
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
            {ls_addvehiclesave}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddVehicle;
const styles = StyleSheet.create({
  edittextStyle: {
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
    marginLeft: s(20),
    marginRight: s(20),
    marginTop: s(10),
  },
  edittextStyle2: {
    width: '43%',
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
  },
  dropdown: {
    // position: 'absolute',
    // top: 46,
    // backgroundColor:"#ffffff"
    // bottom: 0, // Adjust this value to move the dropdown above the input
    // Add any other custom styles for your dropdown
  },
  inputs: {
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    flex: 1,
    color: '#00000098',
    marginLeft: 5,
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
