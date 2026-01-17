

import { Alert, Platform, ToastAndroid } from 'react-native';
import Api from './api';
import qs from 'qs';
// eslint-disable-next-line prettier/prettier
import { URL } from './url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showMessage } from 'react-native-flash-message';


const KEYS = {
  USER_INFO: "userInfo"
};

// User Preferences Methods
const storeData = async (key, data) => {
  try {
    const info = JSON.stringify(data);
    await AsyncStorage.setItem(key, info);
  } catch (error) {
    console.log(error.message);
  }
};


export const getData = async key => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_INFO);


    const info = data !== null ? JSON.parse(data) : ""

    return info;
  } catch (error) {
    console.log(error.message);
    return null;
  }
};

export const userLogin = async (data, navigate) => {

  try {


    const response = await Api.post(`${URL.userLogin}`, data);

 
    if (response?.data?.success) {
      await storeData(KEYS.USER_INFO, response?.data);
      navigate.navigate('MyTabs')

      showMessage({
        message: response?.data?.message,
        type: "success",
      });
    } else {


      showMessage({
        message: response?.data?.message,
        type: "danger",
      });
    }
 
    return response?.data;
  } catch (error) {

    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};

export const getBookingDate = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.get(`${URL.getBookingDate}`);

    return response?.data;
  } catch (error) {


    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
    //     cancelable: true,
    //   });
    // }

    showMessage({
      message: error?.response?.data?.message,
      type: "danger",
    });
    return error?.response?.data;
  }

};
export const tmpLogin = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.tmpLogin}`, data1);

    return response?.data;
  } catch (error) {

    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const changePin = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.changePin}`, data1);

    return response?.data;
  } catch (error) {


    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const applyCoupon = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.applyCoupon}`, data1);

    return response?.data;
  } catch (error) {

    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const specialServiceType = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.specialServiceType}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const serviceType = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.serviceType}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const serviceConfirm = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.serviceConfirm}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const bookService = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.bookService}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const slotslist = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.slots}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const reviews = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.reviews}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const deleteuser = async (data, navigate) => {

  try {

    // console.log(data);
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.deleteuser}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const myOrders = async (data, navigate) => {

  try {

    // console.log(data);
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.myOrders}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const editProfile = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.editProfile}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const forgotPassword = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.forgotPassword}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
 
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const signup = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.signup}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    if (Platform.OS === 'android') {
      ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    } else {
      //   AlertIOS.alert(error?.response?.data?.message);
      Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
        cancelable: true,
      });
    }
    return error?.response?.data;
  }

};


export const deleteVehicle = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.deleteVehicle}`, data1);

    return response?.data;
  } catch (error) {

    console.log("error--------------", error);

    return error?.response?.data;
  }

};
export const editVehicle = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.editVehicle}`, data1);

    return response?.data;
  } catch (error) {

    console.log("error--------------", error);

    return error?.response?.data;
  }

};
export const addVehicle = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);
 
    const response = await Api.post(`${URL.addVehicle}`, data);

    return response?.data;
  } catch (error) {

    console.log("error--------------", error);

    return error?.response?.data;
  }

};
export const notificationList = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.notificationList}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log("error--------------", error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const notificationDelete = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.notificationDelete}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log("error--------------", error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const getNotificationCount = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.getNotificationCount}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log("error--------------", error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const viewVehicle = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.viewVehicle}`, data1);

    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log("error--------------", error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const vehicleSize = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.get(`${URL.vehicleSize}`,);
 
    return response?.data;
  } catch (error) {

    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const slider = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.get(`${URL.slider}`,);
 
    return response?.data;
  } catch (error) {

    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const city = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.get(`${URL.city}`,);
 
    return response?.data;
  } catch (error) {


    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const getProfile = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.getProfile}`, data1);

    return response?.data;
  } catch (error) {

    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const offer = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.offer}`, data1);
 
    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};
export const offernew = async (data, navigate) => {

  try {
    var data1 = qs.stringify(data);

    const response = await Api.post(`${URL.offernew}`, data1);
 
    return response?.data;
  } catch (error) {
    // console.log('error');
    console.log(error);
    // dispatch(loading(false));
    // if (Platform.OS === 'android') {
    //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
    // } else {
    //   //   AlertIOS.alert(error?.response?.data?.message);
    //   Alert.alert('', error?.response?.data?.message, [{ text: 'OK' }], {
    //     cancelable: true,
    //   });
    // }
    return error?.response?.data;
  }

};

export const addNumbers = (num1, num2) => {
  // Check if both inputs are numbers
  if (typeof num1 !== 'number' || typeof num2 !== 'number') {
    throw new Error('Both inputs must be numbers');
  }

  // Add the numbers
  const sum = num1 + num2;

  // Return the sum
  return sum;
};


export const userForgetPin = (data, navigate) => {
  return async dispatch => {
    try {
      // var data1 = qs.stringify(data);

      const response = await Api.post(`${URL.forgotPassword}`, data);



      if (Platform.OS === 'android') {
        ToastAndroid.show(response?.data?.message, ToastAndroid.SHORT);
      } else {
        //   alert(response?.data?.message);
        Alert.alert('', response?.data?.message, [{ text: 'OK' }], {
          cancelable: true,
        });
      }

      return response?.data;
    } catch (error) {
      // console.log('error');
      console.log(error);
      dispatch(loading(false));
      // if (Platform.OS === 'android') {
      //   ToastAndroid.show(error?.response?.data?.message, ToastAndroid.SHORT);
      // } else {
      //   //   AlertIOS.alert(error?.response?.data?.message);
      //   Alert.alert('', error?.response?.data?.message, [{text: 'OK'}], {
      //     cancelable: true,
      //   });
      // }
      return error?.response?.data;
    }
  };
};
