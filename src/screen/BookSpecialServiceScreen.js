import {
  FlatList,
  Image,
  ScrollView,
  Touchable,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Alert,
  Button,
  PermissionsAndroid,
  Platform,
  useColorScheme,
} from 'react-native';
import ColorPath from '../assets/ColorPath';
import {Text} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {CheckBox} from 'react-native-elements';
import HeaderTwo from '../Component/HeaderTwo';
import {s} from 'react-native-size-matters';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {
  bookService,
  city,
  getBookingDate,
  getData,
  serviceType,
  slotslist,
  specialServiceType,
  viewVehicle,
} from '../services/servicesm';
import LodingScreen from './LodingScreen';
import PickerModal from 'react-native-picker-modal-view';
import {SelectList} from 'react-native-dropdown-select-list';
import Modal from 'react-native-modal';
import Permissions, {
  check,
  request,
  PERMISSIONS,
  RESULTS,
} from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import {localizedStrings} from '../localization/Locale';
import {showMessage} from 'react-native-flash-message';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {promptForEnableLocationIfNeeded} from 'react-native-android-location-enabler';
import FusedLocation from 'react-native-fused-location';
const BookSpecialServiceScreen = ({navigation, route}) => {
  const isAndroid = Platform.OS === 'android';
  const isDarkMode = useColorScheme() === 'dark';
  const primaryTextColor = isDarkMode ? ColorPath.white : ColorPath.darkblue;
  const secondaryTextColor = isDarkMode ? ColorPath.gray_lite : ColorPath.gray;
  const sheetBackgroundColor = isDarkMode ? '#1c1c1e' : '#fff';
  const refRBSheet = useRef();
  const refRBSheet2 = useRef();
  const [checked, setChecked] = React.useState(true);
  const toggleCheckbox = () => setChecked(!checked);

  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loder, setloder] = useState(false);
  const [cityList, setcityList] = useState([]);
  const [serviceList, setServiceList] = useState([]);
  const [address, setaddress] = useState('');
  const [dateList, setdateList] = useState([]);
  const [slotList, setslotList] = useState([]);
  const [array, setArray] = useState([]);
  const [array2, setArray2] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [marker, setMarker] = useState(null);
  const [activeMarker, setActiveMarker] = useState(null);
  const [location, setlocation] = useState(null);
  const [resenesentLaction, setResenesentLaction] = useState([]);

  const [selected, setSelected] = React.useState('');
  const [selectedDate2, setSelectedDate2] = React.useState('');
  const [selectedSlot2, setSelectedSlot2] = React.useState('');
  console.log(selectedDate2);
  console.log(selectedSlot2);
  console.log(selectedSlot2);

  const {
    ls_pleaseSelectSomeServices,
    ls_pleaseEnterYourAddress,
    ls_pleaseSelectYourCity,
    ls_pleaseSelectServiceDate,
    ls_pleaseSelectServiceSlot,
    ls_selectYourCity,
    ls_selectDate,
    ls_selectSlot,
    ls_add,
    ls_remove,
    ls_Specialinter,
  } = localizedStrings;

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(false);

    const formattedDate = moment(currentDate).format('DD-MM-YYYY');
    console.log(formattedDate);
    setSelectedDate2(formattedDate);
    console.log(currentDate);
    setDate(currentDate);
  };

  const showDateTimePicker = () => {
    setShowPicker(true);
  };

  const [time, setTime] = useState(new Date());
  const [showPicker2, setShowPicker2] = useState(false);

  const onChange2 = (event, selectedTime) => {
    const currentTime = selectedTime || time;
    setShowPicker2(false);
    const formattedDate = moment(selectedTime).format('hh mm A');
    console.log(formattedDate);
    setSelectedSlot2(formattedDate);
    setTime(currentTime);
  };

  const showTimePicker = () => {
    setShowPicker2(true);
  };

  const nextClick = async () => {
    console.log('dsfdsf---');
    if (array?.length == 0) {
      console.log('dsfdsf');
      showMessage({
        message: ls_pleaseSelectSomeServices,
        type: 'danger',
      });
    } else if (address.trim() == '') {
      console.log('dsfdsf');

      showMessage({
        message: ls_pleaseEnterYourAddress,
        type: 'danger',
      });
    } else if (!selectedDate2) {
      console.log('dsfdsf--3');
      showMessage({
        message: ls_pleaseSelectServiceDate,
        type: 'danger',
      });
    }/*  else if (!selectedSlot2) {
      console.log('dsfdsf--4');
      showMessage({
        message: ls_pleaseSelectServiceSlot,
        type: 'danger',
      });
    } */ else {
      console.log('dfsdbbbbbb');
      setloder(true);
      const bookedServiceIds = [...array].join();

      const response = await getData();

      // const foundObject = cityList.find(item => item.value === selected);
      // const foundObjectdate = dateList.find(item => item.value === selectedDate2);
      // const foundObjectslot = slotList.find(item => item.value === selectedSlot2);
      // const selectedDatem = selectedDate2.replace(
      //   "Hoy(",
      //   ""
      // ).replace(")", "");
      const params = {
        userId: response?.userInfo?.userId,
        vehicleId: route?.params?.vehicleInfo?.vehicleId,
        serviceType: bookedServiceIds,
        address: address,
        cityId: 18,
        serviceDate: selectedDate2,
        slotId: selectedSlot?.Id ?? selectedSlot2,
      };

      if (marker?.latitude) {
        const {latitude, longitude} = marker;
        params.lat = latitude;
        params.long = longitude;
      }

      // bookService

      const responseapibookService = await bookService(params);
      const {success, message} = responseapibookService;

      if (success) {
        const {servieInfo} = responseapibookService;
        setloder(false);
        // showMessage({
        //   message: message,
        //   type: 'success',
        // });
        navigation.navigate('ConfirmOrderScreen', servieInfo);
        refRBSheet.current.close();
      } else {
        setloder(false);
        showMessage({
          message: message,
          type: 'danger',
        });
      }
    }
  };

  const [locationPermission, setLocationPermission] = useState(null);

  useEffect(() => {
    check(PERMISSIONS.IOS.LOCATION_ALWAYS)
      .then(result => {
        setLocationPermission(result);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  const requestLocationPermission = () => {
    request(PERMISSIONS.IOS.LOCATION_ALWAYS)
      .then(result => {
        setLocationPermission(result);
      })
      .catch(error => {
        console.log(error);
      });
  };

  const requestLocationPermission2 = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Geolocation Permission',
          message: 'Can we access your location?',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      // console.log('granted', granted);
      if (granted === 'granted') {
        // console.log('You can use Geolocation');
        return true;
      } else {
        // console.log('You cannot use Geolocation');
        return false;
      }
    } catch (err) {
      return false;
    }
  };

  const [location2, setLocation2] = useState(false);

  // console.log(location2);
  // function to check permissions and get Location
  const getLocation = async () => {
    try {
      const result = requestLocationPermission2();

      // console.log("resultl==============", result);
      result.then(res => {
        // console.log('res is:', res);
        if (res) {
          Geolocation?.getCurrentPosition(
            position => {
              // console.log("position from new", position);
              setLocation2(position);
              geolocationSuccessCallback(position?.coords);
            },
            async error => {
              // See error code charts below.
              // console.log(error.code, error.message);

              FusedLocation.setLocationPriority(
                FusedLocation.Constants.HIGH_ACCURACY,
              );
              const position = await FusedLocation.getFusedLocation();
              // setLocation(position);

              const {latitude, longitude} = position;
              setlocation({
                lat: latitude,
                lng: longitude,
              });

              setMarker({
                latitude,
                longitude,
                longitudeDelta: 0.1,
                latitudeDelta: 0.1,
              });
              // mapViewRef.current.animateToRegion({latitude, longitude,longitudeDelta:0.1,latitudeDelta:0.1 }, 1000);
              geolocationSuccessCallback(position);
              if (error.code === 2) {
                Alert.alert(
                  'Location Services Disabled',
                  'Location services are turned off on your device. Please enable location services to use this feature.',
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        handleEnabledPressed();
                        console.log('OK Pressed');
                      },
                    },
                  ],
                  {cancelable: false},
                );
              }
              setLocation2(false);
            },
            {enableHighAccuracy: true, timeout: 3000, maximumAge: 10000},
          );
        }
      });
    } catch (error) {
      console.log('error=======================', error);
    }

    // console.log(location);
  };

  async function handleEnabledPressed() {
    if (Platform.OS === 'android') {
      try {
        const enableResult = await promptForEnableLocationIfNeeded();
        console.log('enableResult', enableResult);

        if (enableResult == 'enabled') {
          getLocation();
        } else {
        }

        // The user has accepted to enable the location services
        // data can be :
        //  - "already-enabled" if the location services has been already enabled
        //  - "enabled" if user has clicked on OK button in the popup
      } catch (error) {
        if (error instanceof Error) {
          console.error(error.message);
          // The user has not accepted to enable the location services or something went wrong during the process
          // "err" : { "code" : "ERR00|ERR01|ERR02|ERR03", "message" : "message"}
          // codes :
          //  - ERR00 : The user has clicked on Cancel button in the popup
          //  - ERR01 : If the Settings change are unavailable
          //  - ERR02 : If the popup has failed to open
          //  - ERR03 : Internal error
        }
      }
    }
  }

  const [isProfileEditable, setIsProfileEditable] = useState(true); // Assuming it's initially editable

  // console.log(route?.params?.vehicleInfo?.vehicleId);
  // Function to handle city selection
  const handleSelectCity = city => {
    setSelectedCity(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectCityClose = () => {
    // Handle any logic you need when the modal is closed
  };
  const handleSelectDate = async date => {
    const dateValue = date?.Value ?? date;
    setSelectedDate(date);
    setSelectedDate2(dateValue);

    const selectedDate = String(dateValue).replace('Hoy(', '').replace(')', '');

    const params2 = {
      date: selectedDate,
    };

    // const responseapi = await getProfile(params)
    const responseapislot = await slotslist(params2);
    // slots

    const slots = responseapislot?.slotList.map(item => {
      const {id, minTime, maxTime} = item;
      const label = minTime + ' to ' + maxTime;
      const slot = {
        Id: id,
        Name: label,
        Value: label,
        key: id,
        value: label,
      };

      return slot;
    });

    setslotList(slots);
  };

  // Function to handle closing of the picker modal
  const handleSelectDateClose = () => {
    // Handle any logic you need when the modal is closed
  };
  const handleSelectSlot = async date => {
    setSelectedSlot(date);
    const slotValue = date?.Id ?? date?.Value ?? date?.Name ?? date;
    setSelectedSlot2(slotValue);
  };

  // Function to handle closing of the picker modal
  const handleSelectSlotClose = () => {
    // Handle any logic you need when the modal is closed
  };

  useEffect(() => {
    navigation.addListener('focus', () => {
      // fetchCurrentPosition()
      getLocation();
      getuserDate();
    });
    // getuserDate()
    return () => {};
  }, []);

  const requestPermission = async () => {
    try {
      // Request permission to access location
      const response = await Permissions.request('location');
      return response;
    } catch (error) {
      // console.log(error.message);
    }
  };

  const fetchCurrentPosition = async () => {
    try {
      // checking location permission
      const locationPermission = await requestPermission();

      // if (locationPermission === "authorized") {
      const options = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        showLocationDialog: true,
        forceRequestLocation: true,
      };

      Geolocation.getCurrentPosition(
        geolocationSuccessCallback(),
        geolocationErrorCallback(),
        options,
      );
      // }
    } catch (error) {
      console.log(error.message);
    }
  };
  const geolocationSuccessCallback = async position => {
    try {
      const API_KEY = 'AIzaSyCSvVF7WWO-Q_AAaq-ns3iZepH7jNoV1G0';

      setMarker(position);
      setActiveMarker('map');
      const coords = position;
      const {latitude, longitude} = coords;

      setlocation({
        lat: latitude,
        lng: longitude,
      });

      // const response = await makeRequestWithoutBaseURL(
      //   `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`
      // );

      // const { status } = response;

      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`;

      axios
        .get(url)
        .then(response => {
          // Handle response data

          const {results} = response.data;

          // filtering addresses result(taking first address only)
          const filteredResult = [results[0]];

          setaddress(filteredResult[0]?.formatted_address);
        })
        .catch(error => {
          // Handle error
          console.error('Error fetching geocoding data:', error);
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  const geolocationErrorCallback = error => {
    // this.props.navigation.pop();

    if (
      error.code === 2 &&
      error.message === 'No location provider available.'
    ) {
      Alert.alert(
        '',
        "Make sure your device's Location/GPS is ON",
        [{text: 'OK'}],
        {cancelable: false},
      );
    } else {
      Alert.alert(
        'Error',
        "Something went wrong...\nMake sure your device's Location/GPS is ON",
        [{text: 'OK'}],
        {cancelable: false},
      );
    }
  };

  const getuserDate = async () => {
    setloder(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    const params2 = {
      vehicleId: route?.params?.vehicleInfo?.vehicleId,
    };

    const responseapicity = await city(params);
    const responseApiDate = await getBookingDate(params);
    const responseApiVehicleservi = await viewVehicle(params2);
    const responseApiVehicleserviceType = await specialServiceType(params2);

    setloder(false);
    if (responseapicity?.success) {
      const cities = responseapicity?.cityList.map(item => ({
        Id: item.id,
        Name: item.city,
        Value: item.city,
        key: item?.id,
        value: item?.city,
      }));
      setcityList(cities);
      setServiceList(responseApiVehicleserviceType?.specialRequestList);

      const bookingDates = responseApiDate?.dates.map((item, index) => ({
        Id: index,
        Name: item,
        Value: item,
        key: index,
        value: item,
      }));

      setdateList(bookingDates);
    }
  };

  // Function to handle adding or removing "3" from the array
  const handleArrayUpdate = (e, data) => {
    if (array.includes(e)) {
      // If "3" is present, remove it from the array
      const updatedArray = array.filter(item => item !== e);
      const updatedArray2 = array2.filter(item => item.id !== e);
      setArray(updatedArray);
      setArray2(updatedArray2);
      // const result =  array2.find(item => item.id === id)
    } else {
      // If "3" is not present, add it to the array
      const updatedArray = [...array, e];
      const updatedArray2 = [...array2, data];
      setArray(updatedArray);
      setArray2(updatedArray2);
    }
  };

  const handleLocationSelect = (data, details) => {
    setSelectedLocation(details.geometry.location);

    setActiveMarker('search');
    // Set active marker from the search bar
    setlocation({
      lat: details.geometry.location.lat,
      lng: details.geometry.location.lng,
    });
  };

  const onRegionChange = newRegion => {
    const {latitude, longitude} = newRegion;

    // console.log(newRegion);
    // console.log(latitude);
    // console.log(longitude);
    // setRegion(newRegion);
    geolocationSuccessCallback({latitude, longitude});
    setlocation({
      lat: latitude,
      lng: longitude,
    });
  };
  const handleMapPress = event => {
    const {coordinate} = event.nativeEvent;
    console.log(
      'eventeventeventeventeventeventeventeventeventeventeventeventeventeventeventeventeventeventevent---',
      coordinate,
    );

    geolocationSuccessCallback(coordinate);
    setlocation({
      lat: coordinate.latitude,
      lng: coordinate.longitude,
    });
  };

  const handleNavigateHome = async () => {
    setResenesentLaction(item => [...item, selectedLocation]);
    if (location) {
      navigation.navigate('LocationSeeting', {
        latitude: location.lat,
        longitude: location.lng,
      });
    }
  };

  const renderItem = ({item}) => (
    <View
      style={{
        backgroundColor: ColorPath.white,
        margin: 10,
        padding: 10,
        borderRadius: 10,
      }}>
      <View style={{flexDirection: 'row'}}>
        <View style={{width: '65%'}}>
          <Text
            style={{
              color: ColorPath.darkblue,
              fontSize: 15,
              fontFamily: 'Lato-Regular',
              lineHeight: s(18),
            }}>
            {item?.name}
          </Text>
          <Text
            style={{
              color: ColorPath.gray,
              fontSize: 13,
              fontFamily: 'Lato-Regular',
              lineHeight: s(18),
            }}>
            {' '}
            {item?.description}{' '}
          </Text>

          <View>
            {/* <Text style={{ color: ColorPath.darkblue, fontSize: 12, fontWeight: '600', fontFamily: 'Lato-Regular', lineHeight: s(18), }} onPress={() => nextClick()} >Read more</Text> */}
            <View
              style={{
                padding: 0.5,
                backgroundColor: ColorPath.darkblue,
                width: '28%',
              }}></View>
          </View>
        </View>

        <View style={{width: '35%'}}>
          <Image
            style={{
              height: 95,
              width: 110,
              borderRadius: 10,
              justifyContent: 'center',
            }}
            source={{uri: item.image}}
          />
        </View>
      </View>

      <View
        style={{
          padding: 0.5,
          backgroundColor: ColorPath.lightblue_outline,
          marginTop: 10,
          marginBottom: 10,
        }}
      />

      <View style={{flexDirection: 'row', marginTop: 5, marginBottom: 5}}>
        <View
          style={{width: '80%', flexDirection: 'row', alignContent: 'center'}}>
          <Text style={{fontSize: 14, color: ColorPath.gray}}>Price: </Text>
          <Text
            style={{fontSize: 15, color: ColorPath.gray, fontWeight: '700'}}>
            L{item?.price}
          </Text>
        </View>

        <TouchableOpacity
          style={{}}
          onPress={() => {
            handleArrayUpdate(item?.id, item);
            // refRBSheet.current.open()
          }}>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: array.includes(item?.id)
                ? '#ff3232'
                : ColorPath.lightblue,
              padding: 3,
              borderRadius: 5,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {/* <Text style={{ color: ColorPath.black, marginLeft: 3, fontSize: 13 }}> {array.includes(item?.id) ? "" : "+ "}   </Text> */}
            <Text
              style={{
                color: array.includes(item?.id)
                  ? '#ffffff'
                  : ColorPath.darkblue,
                marginLeft: 3,
                fontSize: 13,
                marginRight: 4,
                fontWeight: '600',
              }}>
              {array.includes(item?.id) ? ls_remove : ls_add}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
  const renderItem2 = ({item}) => (
    <View style={{backgroundColor: ColorPath.white, borderRadius: 10}}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={{flex: 3}}>
          <Text
            style={{
              fontSize: 16,
              marginLeft: -15,
              width: '70%',
              fontFamily: 'Lato-Regular',
              lineHeight: s(18),
              fontWeight: '600',
              marginLeft: 25,
              color: ColorPath.darkblue,
            }}>
            {item?.name}
          </Text>
        </View>

        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 3,
            justifyContent: 'flex-end',
          }}>
          <Text style={{fontSize: 14, margin: 5, color: ColorPath.darkblue}}>
            L{item?.price}
          </Text>
          <TouchableOpacity
            onPress={() => {
              handleArrayUpdate(item?.id, item);
              // refRBSheet.current.open()
            }}>
            <Image
              style={{height: 25, width: 27, marginRight: 10}}
              source={require('../assets/images/delete_red.png')}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          backgroundColor: ColorPath.blue,
          padding: 0.3,
          marginTop: 10,
          marginBottom: 10,
        }}></View>
    </View>
  );

  const {
    ls_bookService,
    ls_confirmBtn,
    ls_selectYourService,
    ls_selectServiceLocation,
    ls_selectLocation,
    ls_address,

    ls_continue,
    ls_fetchingServiceSlots,
    ls_search,
  } = localizedStrings;

  const confimeOoder = () => {
    if (array?.length == 0) {
      showMessage({
        message: ls_pleaseSelectSomeServices,
        type: 'danger',
      });
    } else {
      refRBSheet.current.open();
    }
  };

  const [region, setRegion] = useState({
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
    latitude: 27.239004201297067,
    longitude: 75.90775564312935,
  });
  return (
    <View>
      {!loder && (
        <HeaderTwo nav={navigation} title={ls_bookService} bpress={true} />
      )}
      {loder ? (
        <LodingScreen />
      ) : (
        <View style={{marginTop: 10, marginBottom: 320}}>
          <FlatList
            data={serviceList}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />

          <TouchableOpacity
            style={{
              margin: 5,
              backgroundColor: ColorPath.darkblue,
              height: 50,
              marginLeft: 20,
              marginRight: 20,
              borderRadius: 10,
              marginTop: 10,
              marginBottom: 10,
            }}
            onPress={() => {
              confimeOoder();
            }}
            // onPress={() => nextClick()}
          >
            <Text
              style={{
                color: ColorPath.white,
                fontWeight: 500,
                textAlign: 'center',
                marginTop: 13,
              }}>
              {ls_confirmBtn}
            </Text>
          </TouchableOpacity>

          <RBSheet
            ref={refRBSheet}
            closeOnDragDown={true}
            closeOnPressMask={true}
            customStyles={{
              wrapper: {
                backgroundColor: 'transparent',
              },
              draggableIcon: {
                backgroundColor: '#2D2D2D',
              },
              container: {
                flex: 5,
                backgroundColor: sheetBackgroundColor,
              },
            }}>
            <FlatList
              data={array2}
              renderItem={renderItem2}
              keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
              ListHeaderComponent={() => (
                <View>
                  <Text
                    style={{
                      marginTop: 60,
                      fontSize: 17,
                      color: primaryTextColor,
                      fontWeight: '500',
                      marginLeft: 25,
                      marginBottom: 15,
                    }}>
                    {/* Select Your Services */}
                    {ls_selectYourService}
                  </Text>
                </View>
              )}
              ListFooterComponent={() => (
                <View>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    marginTop: 15,
                    marginLeft: 15,
                    alignItems: 'center',
                  }}
                  // onPress={() => mapClick()}
                  onPress={() => refRBSheet2.current.open()}>
                  <Image
                    style={{height: 25, width: 25}}
                    source={require('../assets/images/select_location_icon.png')}
                  />

                  <Text
                    style={{
                      height: 20,
                      width: '80%',
                      marginLeft: 10,
                      color: secondaryTextColor,
                      fontWeight: '400',
                      fontSize: 15.5,
                    }}>
                    {ls_selectServiceLocation}
                  </Text>
                </TouchableOpacity>

                <View
                  style={{
                    backgroundColor: ColorPath.blue,
                    padding: 0.5,
                    marginTop: 10,
                    marginBottom: 10,
                    height: 0.5,
                  }}></View>

                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 20,
                    marginLeft: 15,
                    alignItems: 'center',
                  }}>
                  <Image
                    style={{height: 25, width: 25}}
                    source={require('../assets/images/address_icon.png')}
                  />

                  {/* <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "400", fontSize: 15.5 }}>Address</Text> */}
                  <Text
                    style={{
                      width: '90%',
                      marginLeft: 10,
                      color: primaryTextColor,
                      fontWeight: '400',
                      fontSize: 15.5,
                    }}>
                    {address}
                  </Text>
                  {/* <Text style={{ height: 20, width: '90%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "400", fontSize: 15.5 }}>{address}</Text> */}
                </View>

                {/* <View style={{ backgroundColor: ColorPath.blue, padding: 0.5, marginTop: 10, marginBottom: 10, height: 0.5 }}></View>

                <View style={{ marginLeft: 5, }} >

                  <SelectList
                    setSelected={(val) => setSelected(val)}
                    data={cityList}
                    dropdownStyles={styles.dropdown}
                    boxStyles={{ paddingLeft: 45, borderColor: ColorPath.gray_outline, borderWidth: 0 }}
                    save="value"
                    value={selected}
                    defaultValue={selected}
                    defaultOption={selectedCity}
                    placeholder="Select city"
                  />

                  <Image style={{ width: 25, height: 25, marginBottom: 0, marginLeft: 10, position: "absolute", top: 12 }} source={require('../assets/images/select_your_city_icon.png')} />
                </View> */}

                <View style={{marginLeft: 5}}>
                  <View
                    style={{
                      backgroundColor: ColorPath.blue,
                      padding: 0.5,
                      marginTop: 10,
                      marginBottom: 10,
                      height: 0.5,
                    }}></View>

                  {isAndroid ? (
                    <PickerModal
                      items={dateList}
                      selected={selectedDate}
                      onSelected={handleSelectDate}
                      onClosed={handleSelectDateClose}
                      disabled={!isProfileEditable}
                      backButtonDisabled
                      showToTopButton={true}
                      showAlphabeticalIndex={true}
                      autoGenerateAlphabeticalIndex={true}
                      searchPlaceholderText="Search dates"
                      renderSelectView={(disabled, selected, showModal) => (
                        <TouchableOpacity
                          style={{
                            flexDirection: 'row',
                            marginTop: 20,
                            marginLeft: 12,
                            alignItems: 'center',
                          }}
                          onPress={() => showModal()}>
                          <Image
                            style={{height: 25, width: 25}}
                            source={require('../assets/images/select_date_icon.png')}
                          />

                          <Text
                            style={{
                              height: 20,
                              width: '80%',
                              marginLeft: 10,
                              color: primaryTextColor,
                              fontWeight: '600',
                              fontFamily: 'Lato-Regular',
                              lineHeight: s(18),
                              fontSize: 15,
                            }}>
                            {selectedDate?.Name ||
                            selectedDate?.Value ||
                            selectedDate2
                              ? selectedDate?.Name ||
                                selectedDate?.Value ||
                                selectedDate2
                              : ls_pleaseSelectServiceDate}
                          </Text>
                        </TouchableOpacity>
                      )}
                    />
                  ) : (
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        marginTop: 20,
                        marginLeft: 12,
                        alignItems: 'center',
                      }}
                      onPress={() => showDateTimePicker()}>
                      <Image
                        style={{height: 25, width: 25}}
                        source={require('../assets/images/select_date_icon.png')}
                      />

                      <Text
                        style={{
                          height: 20,
                          width: '80%',
                          marginLeft: 10,
                          color: primaryTextColor,
                          fontWeight: '600',
                          fontFamily: 'Lato-Regular',
                          lineHeight: s(18),
                          fontSize: 15,
                        }}>
                        {selectedDate2
                          ? selectedDate2
                          : ls_pleaseSelectServiceDate}
                      </Text>
                    </TouchableOpacity>
                  )}

                  <View
                    style={{
                      backgroundColor: ColorPath.blue,
                      padding: 0.5,
                      marginTop: 10,
                      marginBottom: 10,
                      height: 0.5,
                    }}></View>
                  {!isAndroid && showPicker && (
                    <DateTimePicker
                      testID="dateTimePicker"
                      value={date}
                      mode="date" // or "time" for time picker
                      is24Hour={true}
                      display="default"
                      onChange={onChange}
                      minimumDate={new Date()}
                    />
                  )}

                  {isAndroid ? (
                    <PickerModal
                      items={slotList}
                      selected={selectedSlot}
                      onSelected={handleSelectSlot}
                      onClosed={handleSelectSlotClose}
                      disabled={!isProfileEditable || !selectedDate}
                      backButtonDisabled
                      showToTopButton={true}
                      showAlphabeticalIndex={true}
                      autoGenerateAlphabeticalIndex={true}
                      searchPlaceholderText="Search slots"
                      renderSelectView={(disabled, selected, showModal) => (
                        <TouchableOpacity
                          style={{
                            flexDirection: 'row',
                            marginTop: 20,
                            marginLeft: 12,
                            alignItems: 'center',
                          }}
                          onPress={() => showModal()}>
                          <Image
                            style={{height: 25, width: 25}}
                            source={require('../assets/images/select_date_icon.png')}
                          />

                          <Text
                            style={{
                              height: 20,
                              width: '80%',
                              marginLeft: 10,
                              color: primaryTextColor,
                              fontWeight: '600',
                              fontFamily: 'Lato-Regular',
                              lineHeight: s(18),
                              fontSize: 15,
                            }}>
                            {selectedSlot?.Name ||
                            selectedSlot?.Value ||
                            selectedSlot2
                              ? selectedSlot?.Name ||
                                selectedSlot?.Value ||
                                selectedSlot2
                              : ls_pleaseSelectServiceSlot}
                          </Text>
                        </TouchableOpacity>
                      )}
                    />
                  ) : (
                    selectedDate && (
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          marginTop: 20,
                          marginLeft: 12,
                          alignItems: 'center',
                        }}
                        onPress={() => showTimePicker()}>
                        <Image
                          style={{height: 25, width: 25}}
                          source={require('../assets/images/select_date_icon.png')}
                        />

                        <Text
                          style={{
                            height: 20,
                            width: '80%',
                            marginLeft: 10,
                            color: primaryTextColor,
                            fontWeight: '600',
                            fontFamily: 'Lato-Regular',
                            lineHeight: s(18),
                            fontSize: 15,
                          }}>
                          {selectedSlot2
                            ? selectedSlot2
                            : ls_pleaseSelectServiceSlot}
                        </Text>
                      </TouchableOpacity>
                    )
                  )}
                  {/* <Button title="Show Time Picker" onPress={showTimePicker} /> */}
                  {!isAndroid && showPicker2 && (
                    <DateTimePicker
                      testID="timePicker"
                      value={time}
                      mode="time" // Set mode to "time" for time picker only
                      is24Hour={false}
                      display="default"
                      onChange={onChange2}
                    />
                  )}

                  {/* <Image style={{ width: 25, height: 25, marginBottom: 0, marginLeft: 10, position: "absolute", top: 12 }} source={require('../assets/images/select_date_icon.png')} /> */}
                </View>
                {selectedDate && (
                  <View
                    style={{
                      backgroundColor: ColorPath.blue,
                      padding: 0.5,
                      marginTop: 10,
                      marginBottom: 10,
                      height: 0.5,
                    }}></View>
                )}

                <View
                  style={{
                    borderColor: ColorPath.blue,
                    borderWidth: 1,
                    marginLeft: 20,
                    marginTop: 20,
                    marginRight: 20,
                  }}>
                  <TextInput
                    style={{ color: primaryTextColor, padding: 10 }}
                    multiline
                    placeholder={ls_Specialinter}
                    placeholderTextColor={secondaryTextColor}
                  />
                </View>

                <TouchableOpacity
                  style={{
                    margin: 5,
                    backgroundColor: ColorPath.darkblue,
                    height: 50,
                    marginLeft: 20,
                    marginRight: 20,
                    borderRadius: 10,
                    marginTop: 30,
                    marginBottom: 80,
                  }}
                  onPress={() => nextClick()}>
                  <Text
                    style={{
                      color: ColorPath.white,
                      fontWeight: 500,
                      textAlign: 'center',
                      marginTop: 13,
                    }}>
                    {ls_confirmBtn}
                  </Text>
                </TouchableOpacity>
                </View>
              )}
            />
          </RBSheet>

          <RBSheet
            ref={refRBSheet2}
            closeOnDragDown={false}
            closeOnPressMask={false}
            customStyles={{
              wrapper: {
                backgroundColor: 'transparent',
              },
              draggableIcon: {
                backgroundColor: '#2D2D2D',
              },
              container: {
                flex: 8,
                backgroundColor: sheetBackgroundColor,
              },
            }}>
            <View>
              <View style={{height: '73%'}}>
                <View style={{flex: 1}}>
                  {/* <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1, backgroundColor: 'transparent', }}>

                  </View> */}
                  {/* <MapView
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    initialRegion={{
                      latitude: marker ? marker.latitude : 27.239004201297067,
                      longitude: marker ? marker.longitude : 75.90775564312935,
                      latitudeDelta: 0.1,
                      longitudeDelta: 0.1,
                    }}
                    onRegionChangeComplete={onRegionChange}
                    onPress={handleMapPress}
                  >
                    <View style={styles.markerFixed}>
                      <Image style={styles.marker} source={require('../assets/images/mapicon.png')} />
                    </View>
                    {activeMarker === 'search' && selectedLocation && (
                      <Marker
                        coordinate={{
                          latitude: selectedLocation.lat,
                          longitude: selectedLocation.lng,

                        }}
                        title="Selected Location"
                        pinColor="pink"
                      />
                    )}
                    {activeMarker === 'map' && marker && (
                      <Marker
                        coordinate={{
                          latitude: marker.latitude,
                          longitude: marker.longitude,
                        }}
                        title="Selected Location"
                        pinColor="pink"
                      />
                    )}
                  </MapView> */}

                  <View style={styles.container}>
                    <MapView
                      style={styles.map}
                      initialRegion={{
                        latitude: marker ? marker.latitude : 14.081527,
                        longitude: marker ? marker.longitude : -87.209961,
                        latitudeDelta: 0.1,
                        longitudeDelta: 0.1,
                      }}
                      showsUserLocation={true}
                      showsMyLocationButton={true}
                      onRegionChangeComplete={onRegionChange}
                    />
                    <View style={styles.markerFixed}>
                      <Image
                        style={styles.marker}
                        source={require('../assets/images/mapicon.png')}
                      />
                    </View>
                    {/* <SafeAreaView style={styles.footer}>
        <Text style={styles.region}>{JSON.stringify(region, null, 2)}</Text>
      </SafeAreaView> */}
                  </View>
                </View>
              </View>

              <View
                style={{
                  height: '30%',
                  backgroundColor: sheetBackgroundColor,
                  marginTop: -10,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                }}>
                <ScrollView>
                  <View style={{flexDirection: 'row', margin: 10}}>
                    <View
                      style={{
                        width: '15%',
                        alignContent: 'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        style={{width: 45, height: 45}}
                        source={require('../assets/images/address_icon.png')}
                      />
                    </View>
                    <View style={{width: '80%', marginLeft: 5}}>
                      {/* <Text style={{ color: ColorPath.darkblue, fontSize: 15, fontWeight: "600" }}>Durban</Text> */}
                      {/* <Text style={{ color: ColorPath.gray, fontSize: 14 }}>La Maisonnette Dintevilloise, Champagne - Ardenne, 28 Grande Rue, France</Text> */}
                      <Text style={{color: secondaryTextColor, fontSize: 14}}>
                        {address}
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
                    // onPress={() => handleNavigateHome()}
                    // onPress={() => handleNavigateHome()}
                    onPress={() => refRBSheet2.current.close()}>
                    <Text
                      style={{
                        color: ColorPath.white,
                        fontWeight: 500,
                        textAlign: 'center',
                        marginTop: 13,
                      }}>
                      {ls_continue}
                    </Text>
                  </TouchableOpacity>
                </ScrollView>
              </View>
            </View>
          </RBSheet>
        </View>
      )}
    </View>
  );
};

export default BookSpecialServiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  markerFixed: {
    left: '50%',
    marginLeft: -24,
    marginTop: -48,
    position: 'absolute',
    top: '50%',
  },
  marker: {
    height: 48,
    width: 38,
  },
  footer: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    bottom: 0,
    position: 'absolute',
    width: '100%',
  },
  region: {
    color: '#fff',
    lineHeight: 20,
    margin: 20,
  },
});
