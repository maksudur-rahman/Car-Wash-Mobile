// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {URL} from './url';
// let Api = axios.create({
//   baseURL: URL.API_BASE_URL,
//   // headers: AsyncStorage.getItem('userToken')
//   //   ? {Authorization: `Bearer ${AsyncStorage.getItem('userToken')}`}
//   //   : undefined,
// });
// Api.interceptors.response.use(
//   response => {
//     return response;
//   },
//   error => {
//     console.log( "error",error);
//     // console.log(error?.response?.status);
//     // Do something with response error
//     // return Promise.reject(error);
//     return error
//   },
// );
// export default Api;


import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { URL } from './url';

const Api = axios.create({
  baseURL: URL.API_BASE_URL,
});

// Add an interceptor to set language key in headers
Api.interceptors.request.use(
  async config => {
    // const userToken = await AsyncStorage.getItem('userToken');
    // if (userToken) {
    //   config.headers.Authorization = `Bearer ${userToken}`;
    // }

    // Get language key from AsyncStorage or any other source and set in headers
    const languageKey = await AsyncStorage.getItem('selectedLanguage');

    // console.log("languageKey--", languageKey);
    if (languageKey) {
      config.headers['language'] = languageKey;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Add response interceptor
Api.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    console.log("error", error);
    return Promise.reject(error);
  }
);

export default Api;