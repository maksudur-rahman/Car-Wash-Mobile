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
} from 'react-native';
import ColorPath from '../assets/ColorPath';
import {Text} from 'react-native';
import React, {useEffect, useRef, useState, useMemo, useCallback} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {CheckBox} from 'react-native-elements';
import HeaderTwo from '../Component/HeaderTwo';
import {s} from 'react-native-size-matters';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import FlashMessage from 'react-native-flash-message';
import {
  bookService,
  city,
  getBookingDate,
  getData,
  serviceType,
  slotslist,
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
// import Geolocation from 'react-native-geolocation-service';
import axios from 'axios';
import {localizedStrings} from '../localization/Locale';
import {showMessage} from 'react-native-flash-message';
import {promptForEnableLocationIfNeeded} from 'react-native-android-location-enabler';
import {Platform} from 'react-native';
import FusedLocation from 'react-native-fused-location';
const BookServiceListScreen = ({navigation, route}) => {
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

  console.log(serviceList);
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
  const [selectedDate3, setSelectedDate3] = React.useState(null);
  const [selectedSlot3, setSelectedSlot3] = React.useState(null);

  console.log('marker------------------------------marker1', serviceList);
  console.log('marker------------------------------marker2', selected);
  console.log('marker------------------------------marker3', cityList);
  console.log('marker------------------------------marker4', dateList);
  console.log('marker------------------------------marker4', selectedDate2);
  console.log('marker------------------------------marker5', selectedDate3);
  console.log('marker------------------------------marker6', selectedSlot2);
  console.log('marker------------------------------marker7', selectedDate);
  console.log('marker------------------------------marker7', selectedSlot2);
  console.log('marker------------------------------marker7', selectedSlot3);

  // useEffect(() => {
  //   if (selectedDate2) {
  //     const seleteD = dateList?.find(data => data?.Name == selectedDate2);

  //     console.log(selectedDate2);
  //     console.log(seleteD);

  //     setSelectedDate3(seleteD);
  //   }

  //   return () => {};
  // }, [selectedDate2]);
  // useEffect(() => {
  //   if (selectedDate2) {
  //     const seleteD = slotList?.find(data => data?.key == selectedSlot2);
  //     setSelectedSlot3(seleteD);
  //   }

  //   return () => {};
  // }, [selectedDate2]);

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
  const nextClick = async () => {
    console.log('ghfhgf');
    console.log('ghfhgf', array);

    if (array?.length == 0) {
      console.log('ghfhgf', ls_pleaseSelectSomeServices);
      showMessage({
        message: ls_pleaseSelectSomeServices,
        type: 'danger',
      });

      Alert.alert(ls_pleaseSelectSomeServices);
    } else if (address.trim() == '') {
      showMessage({
        message: ls_pleaseEnterYourAddress,
        type: 'danger',
      });
      Alert.alert(ls_pleaseEnterYourAddress);
    } /* else if (!selected) {

      showMessage({
        message: ls_pleaseSelectYourCity,
        type: "danger",
      });
    } */ else if (!selectedDate2) {
      showMessage({
        message: ls_pleaseSelectServiceDate,
        type: 'danger',
      });
      Alert.alert(ls_pleaseSelectServiceDate);
    } else if (!selectedSlot2) {
      showMessage({
        message: ls_pleaseSelectServiceSlot,
        type: 'danger',
      });
      Alert.alert(ls_pleaseSelectServiceSlot);
    } /* else  if (!selectedDate?.id) {
      showMessage({
        message: ls_pleaseSelectServiceDate,
        type: "danger",
      });
    } */ else {
      setloder(true);

      const bookedServiceIds = [...array].join();

      const response = await getData();

      // const foundObject = cityList.find(item => item.value === selected);
      // const foundObjectdate = dateList.find(item => item.value === selectedDate2);
      const foundObjectslot = slotList.find(
        item => item.value === selectedSlot2,
      );
      const selectedDatem = selectedDate2.replace('Hoy(', '').replace(')', '');

      const params = {
        userId: response?.userInfo?.userId,
        vehicleId: route?.params?.vehicleInfo?.vehicleId,
        serviceType: bookedServiceIds,
        address: address,
        cityId: 18,
        serviceDate: selectedDatem,
        slotId: foundObjectslot.Id,
      };

      if (marker?.latitude) {
        const {latitude, longitude} = marker;
        params.lat = latitude;
        params.long = longitude;
      }

      // bookService

      const responseapibookService = await bookService(params);
      const {success, message} = responseapibookService;
      console.log('responseapibookService', responseapibookService);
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

      if (granted === 'granted') {
        return true;
      } else {
        return false;
      }
    } catch (err) {
      return false;
    }
  };

  const [location2, setLocation2] = useState(false);

  // function to check permissions and get Location
  const getLocation = async () => {
    try {
      const result = requestLocationPermission2();

      result.then(async res => {
        if (res) {
          Geolocation?.getCurrentPosition(
            position => {
              setLocation2(position);
              console.log(position);
              const {latitude, longitude} = position?.coords;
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
              geolocationSuccessCallback(position?.coords);
            },
            async error => {
              // const lastLocation = await Geolocation.getLastKnownPosition();
              // console.log(lastLocation);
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
              console.error(
                'Location could not be retrieved:-------------------------------------',
                position,
              );
              console.error(
                'Location could not be retrieved:-------------------------------------',
                error,
              );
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

  // Function to handle city selection
  const handleSelectCity = city => {
    setSelectedCity(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectCityClose = () => {
    // Handle any logic you need when the modal is closed
  };
  const handleSelectDate = useCallback(async date => {
    setSelectedDate(date);

    console.log('date', date);
    const seleteD = dateList?.find(data => data?.key == date);
    setSelectedDate2(seleteD?.Name);
    // console.log(selectedDate2);
    console.log(seleteD);

    setSelectedDate3(seleteD);
    const selectedDate = seleteD?.Name?.replace('Hoy(', '').replace(')', '');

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
  }, [dateList]);
  const handleSelectDate3 = useCallback(async date => {
    setSelectedSlot(date);

    console.log('date', date);
    const seleteD = slotList?.find(data => data?.key == date);
    setSelectedSlot2(seleteD?.Name);
    // console.log(selectedDate2);
    console.log(seleteD);

    setSelectedSlot3(seleteD);
  }, [slotList]);

  // Function to handle closing of the picker modal
  const handleSelectDateClose = () => {
    // Handle any logic you need when the modal is closed
  };
  const handleSelectSlot = async date => {
    setSelectedSlot(date);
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
    } catch (error) {}
  };

  const fetchCurrentPosition = async () => {
    try {
      // checking location permission
      const locationPermission = await requestPermission();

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
    } catch (error) {
      console.log(error.message);
    }
  };
  const geolocationSuccessCallback = async position => {
    try {
      const API_KEY = 'AIzaSyCSvVF7WWO-Q_AAaq-ns3iZepH7jNoV1G0';

      setActiveMarker('map');
      const coords = position;
      const {latitude, longitude} = coords;

      setlocation({
        lat: latitude,
        lng: longitude,
      });
      setMarker({latitude, longitude, longitudeDelta: 0.1, latitudeDelta: 0.1});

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
          // console.log("dsfkgdsjfgjhdsgfjgdshfgjhg--------------------------------------------------", filteredResult);
          // console.log("dsfkgdsjfgjhdsgfjgdshfgjhg--------------------------------------------------", results);
          // console.log("dsfkgdsjfgjhdsgfjgdshfgjhg--------------------------------------------------", latitude);
          // console.log("dsfkgdsjfgjhdsgfjgdshfgjhg--------------------------------------------------", longitude);
          // console.log("dsfkgdsjfgjhdsgfjgdshfgjhg--------------------------------------------------", response);

          setaddress(filteredResult[0]?.formatted_address);
        })
        .catch(error => {
          // Handle error
          console.error(
            'Error fetching geocoding data:=================================================================================================',
            error,
          );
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

    // const responseapi = await getProfile(params)
    const responseapicity = await city(params);
    const responseApiDate = await getBookingDate(params);
    const responseApiVehicleservi = await viewVehicle(params2);
    const responseApiVehicleserviceType = await serviceType(params2);
    //  viewVehicle

    // serviceType

    setloder(false);
    if (responseapicity?.success) {
      // setSelectedCity({ "Id": responseapi?.profile?.cityId, "Name": responseapi?.profile?.cityName, "Value": responseapi?.profile?.cityName })

      const cities = responseapicity?.cityList.map(item => ({
        Id: item.id,
        Name: item.city,
        Value: item.city,
        key: item?.id,
        value: item?.city,
      }));
      setcityList(cities);
      setServiceList(responseApiVehicleserviceType?.serviceTypelist);

      const bookingDates = responseApiDate?.dates.map((item, index) => ({
        Id: index + 1,
        Name: item,
        Value: item,
        key: index + 1,
        value: item,
      }));

      setdateList(bookingDates);
    }
  };

  const [isModalVisible, setModalVisible] = useState(false);
  const [serId, setserId] = useState('');
  const [serDetail, setserDetail] = useState({});

  const hendletoremoveSer = (e, data) => {
    setserId(e);
    setserDetail(data);
    setModalVisible(true);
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
      setModalVisible(false);
    } else {
      // If "3" is not present, add it to the array
      const updatedArray = [...array, e];
      const updatedArray2 = [...array2, data];
      setArray(updatedArray);
      setArray2(updatedArray2);
      setModalVisible(false);
    }
  };

  const hendletoCheckBox = e => {};

  const data = [
    {id: '1', title: 'Item 1'},
    {id: '2', title: 'Item 2'},
    {id: '3', title: 'Item 3'},
    {id: '4', title: 'Item 3'},
    {id: '5', title: 'Item 3'},
    {id: '6', title: 'Item 3'},
    // Add more items as needed
  ];

  const handleLocationSelect = (data, details) => {
    setSelectedLocation(details.geometry.location);
    // console.log('data',selectedLocation)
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
            {item?.description}
          </Text>

          <View>
            {/* <Text style={{ color: ColorPath.darkblue, fontSize: 12, fontWeight: '600', fontFamily: 'Lato-Regular', lineHeight: s(18), }} onPress={() => nextClick()} >Read more</Text> */}
            {/* <View
              style={{
                padding: 0.5,
                backgroundColor: ColorPath.darkblue,
                width: '28%',
              }}></View> */}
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
          <Text style={{fontSize: 14, margin: 5, color: ColorPath.black}}>
            L{item?.price}
          </Text>
          <TouchableOpacity
            onPress={() => {
              hendletoremoveSer(item?.id, item);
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

  const confirmOrder = () => {
    if (array?.length == 0) {
      showMessage({
        message: ls_pleaseSelectSomeServices,
        type: 'danger',
      });
    } else {
      refRBSheet.current.open();
    }
  };
  const mapViewRef = React.useRef(null);

  const listHeaderComponent = useMemo(
    () => (
      <View>
        <Text
          style={{
            marginTop: 60,
            fontSize: 17,
            color: ColorPath.black,
            fontWeight: '500',
            marginLeft: 25,
            marginBottom: 15,
          }}>
          {/* Select Your Services */}
          {ls_selectYourService}
        </Text>
      </View>
    ),
    [ls_selectYourService],
  );

  const listFooterComponent = useMemo(
    () => (
      <View>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            marginTop: 15,
            marginLeft: 15,
            alignItems: 'center',
          }}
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
              color: ColorPath.gray,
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

          <Text
            style={{
              width: '90%',
              marginLeft: 10,
              color: ColorPath.darkblue,
              fontWeight: '400',
              fontSize: 15.5,
            }}>
            {address}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: ColorPath.blue,
            padding: 0.5,
            marginTop: 10,
            marginBottom: 10,
            height: 0.5,
          }}></View>

        <View style={{marginLeft: 5}}>
          <SelectList
            setSelected={val => handleSelectDate(val)}
            data={dateList}
            dropdownStyles={styles.dropdown}
            boxStyles={{
              paddingLeft: 45,
              borderColor: ColorPath.gray_outline,
              borderWidth: 0,
            }}
            save="key"
            value={selectedDate}
            defaultValue={selectedDate2}
            defaultOption={selectedDate3}
            placeholder={ls_pleaseSelectServiceDate}
          />

          <Image
            style={{
              width: 25,
              height: 25,
              marginBottom: 0,
              marginLeft: 10,
              position: 'absolute',
              top: 12,
            }}
            source={require('../assets/images/select_date_icon.png')}
          />
        </View>
        <View
          style={{
            backgroundColor: ColorPath.blue,
            padding: 0.5,
            marginTop: 10,
            marginBottom: 10,
            height: 0.5,
          }}></View>

        {selectedDate && (
          <View style={{marginLeft: 5}}>
            <SelectList
              setSelected={val => handleSelectDate3(val)}
              data={slotList}
              dropdownStyles={styles.dropdown}
              boxStyles={{
                paddingLeft: 45,
                borderColor: ColorPath.gray_outline,
                borderWidth: 0,
              }}
              save="key"
              value={selectedSlot2}
              defaultOption={selectedSlot3}
              placeholder={ls_pleaseSelectServiceSlot}
            />

            <Image
              style={{
                width: 25,
                height: 25,
                marginBottom: 0,
                marginLeft: 10,
                position: 'absolute',
                top: 12,
              }}
              source={require('../assets/images/select_date_icon.png')}
            />
          </View>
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
            style={{}}
            multiline
            placeholder={ls_Specialinter}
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
    ),
    [
      ls_selectServiceLocation,
      address,
      dateList,
      selectedDate,
      selectedDate2,
      selectedDate3,
      slotList,
      selectedSlot2,
      selectedSlot3,
      ls_pleaseSelectServiceDate,
      ls_pleaseSelectServiceSlot,
      ls_Specialinter,
      ls_confirmBtn,
      handleSelectDate,
      handleSelectDate3,
    ],
  );

  return (
    <View>
      <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
        <View style={styles.modalStyle}>
          <Image
            style={{height: 107, width: 107}}
            source={require('../assets/images/delete_md.png')}
          />

          <Text style={styles.modalText}>Delete? </Text>
          <Text style={styles.modalText2}>
            Are you sure you want to remove?
          </Text>

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1}}>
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
            <View style={{flex: 1}}>
              <TouchableOpacity
                style={styles.buttonContainerModal}
                onPress={() => {
                  handleArrayUpdate(serId, serDetail);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {!loder && (
        <HeaderTwo nav={navigation} title={ls_bookService} bpress={true} />
      )}
      {loder ? (
        <LodingScreen />
      ) : (
        <View style={{marginTop: 10, marginBottom: 320}}>
          {/* <Text>Location Permission: {locationPermission}</Text>
          <Button title="Request Location Permission" onPress={requestLocationPermission} />
          <Button title="Request Location Permission" onPress={getLocation} /> */}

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
              confirmOrder();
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
                zIndex: 1,
              },
            }}>
            <FlatList
              data={array2}
              renderItem={renderItem2}
              keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
              ListHeaderComponent={listHeaderComponent}
              ListFooterComponent={listFooterComponent}
            />
          </RBSheet>

          <RBSheet
            ref={refRBSheet2}
            closeOnDragDown={false}
            closeOnPressMask={false}
            customStyles={{
              wrapper: {
                backgroundColor: '#00000070',
              },
              draggableIcon: {
                backgroundColor: '#2D2D2D',
              },
              container: {
                flex: 8,
                zIndex: 1,
              },
            }}>
            <View>
              <View style={{height: '73%'}}>
                <View style={{flex: 1}}>
                  <View
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      zIndex: 1,
                      backgroundColor: 'transparent',
                    }}></View>
                  {/* <MapView
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    region={{
                      latitude: marker ? marker.latitude : 27.239004201297067,
                      longitude: marker ? marker.longitude : 75.90775564312935,
                      latitudeDelta: 0.1,
                      longitudeDelta: 0.1,
                    }}
                    onPress={handleMapPress}
                  >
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
                      ref={mapViewRef}
                      style={styles.map}
                      initialRegion={{
                        latitude: marker ? marker.latitude : 14.081527,
                        longitude: marker ? marker.longitude : -87.209961,
                        latitudeDelta: marker ? marker.latitudeDelta : 0.1,
                        longitudeDelta: marker ? marker.longitudeDelta : 0.1,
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
                    {/* <TouchableOpacity onPress={()=>{getLocation()}} style={styles.currentFixed}>
                      <Image style={styles.current} source={require('../assets/images/currentLocation.png')} />
                    </TouchableOpacity> */}
                    {/* <SafeAreaView style={styles.footer}>
        <Text style={styles.region}>{JSON.stringify(region, null, 2)}</Text>
      </SafeAreaView> */}
                  </View>
                  {/* {location && (

                    <View style={{ position: 'absolute', bottom: 16, alignSelf: 'center' }}>

                    </View>
                  )} */}
                </View>
              </View>

              <View
                style={{
                  height: '30%',
                  backgroundColor: ColorPath.white,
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
                      <Text style={{color: ColorPath.gray, fontSize: 14}}>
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
                    onPress={() => {
                      if (!address) {
                        showMessage({
                          message: 'please select address',
                          type: 'danger',
                        });
                      } else {
                        refRBSheet2.current.close();
                      }
                    }}>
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

export default BookServiceListScreen;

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
  currentFixed: {
    right: '6%',
    marginLeft: -24,
    marginTop: -48,
    position: 'absolute',
    bottom: '8%',
  },
  marker: {
    height: 48,
    width: 38,
  },
  current: {
    height: 58,
    width: 58,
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
