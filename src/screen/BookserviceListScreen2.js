import { FlatList, Image, ScrollView, Touchable, TextInput, TouchableOpacity, View, StyleSheet, Alert, Button, PermissionsAndroid } from "react-native";
import ColorPath from "../assets/ColorPath";
import { Text } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import RBSheet from "react-native-raw-bottom-sheet";
import { CheckBox } from "react-native-elements";
import HeaderTwo from "../Component/HeaderTwo";
import { s } from "react-native-size-matters";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { bookService, city, getBookingDate, getData, serviceType, slotslist, viewVehicle } from "../services/servicesm";
import LodingScreen from "./LodingScreen";
import PickerModal from "react-native-picker-modal-view";


import Permissions, { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import Geolocation from "@react-native-community/geolocation";
import axios from "axios";
import { localizedStrings } from "../localization/Locale";
import { showMessage } from "react-native-flash-message";
import DateTimePicker from '@react-native-community/datetimepicker';
const BookServiceListScreen2 = ({ navigation, route }) => {

    const refRBSheet = useRef();
    const refRBSheet2 = useRef();
    const [checked, setChecked] = React.useState(true);
    const toggleCheckbox = () => setChecked(!checked);

    const [selectedCity, setSelectedCity] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [loder, setloder] = useState(false)
    const [cityList, setcityList] = useState([])
    const [serviceList, setServiceList] = useState([])
    const [address, setaddress] = useState("")
    const [dateList, setdateList] = useState([])
    const [slotList, setslotList] = useState([])
    const [array, setArray] = useState([]);
    const [array2, setArray2] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
  
    const [marker, setMarker] = useState(null);
    const [activeMarker, setActiveMarker] = useState(null);
    const [location, setlocation] = useState(null)
    const [resenesentLaction, setResenesentLaction] = useState([])




    const {
        ls_pleaseSelectSomeServices,
        ls_pleaseEnterYourAddress,
        ls_pleaseSelectYourCity,
        ls_pleaseSelectServiceDate,
        ls_pleaseSelectServiceSlot,
        ls_selectYourCity,
        ls_selectDate,
        ls_selectSlot
    } = localizedStrings;


    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowPicker(false);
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
        setTime(currentTime);
    };

    const showTimePicker = () => {
        setShowPicker2(true);
    };



    const nextClick = async () => {











        if (array?.length == 0) {
        
            showMessage({
                message: ls_pleaseSelectSomeServices,
                type: "danger",
            });
        } else if (address.trim() == "") {
           
            showMessage({
                message: ls_pleaseEnterYourAddress,
                type: "danger",
            });
        } else if (!selectedCity?.Id) {
           
            showMessage({
                message: ls_pleaseSelectYourCity,
                type: "danger",
            });
        } else if (!selectedDate?.Id) {
            
            showMessage({
                message: ls_pleaseSelectServiceDate,
                type: "danger",
            });
        } else if (!selectedSlot?.Id) {
         
            showMessage({
                message: ls_pleaseSelectServiceSlot,
                type: "danger",
            });
        } /* else  if (!selectedDate?.id) {
      showMessage({
        message: ls_pleaseSelectServiceDate,
        type: "danger",
      });
    } */else {

            const bookedServiceIds = [...array].join();
           
            const selectedDatem = selectedDate.Value.replace(
                "Hoy(",
                ""
            ).replace(")", "");


            const response = await getData()



            const params = {
                userId: response?.userInfo?.userId,
                vehicleId: route?.params?.vehicleInfo?.vehicleId,
                serviceType: bookedServiceIds,
                address: address,
                cityId: selectedCity.Id,
                serviceDate: selectedDatem,
                slotId: selectedSlot.Id
            };

       

            if (marker?.latitude) {
                const { latitude, longitude } = marker;
                params.lat = latitude;
                params.long = longitude;
            }


            // bookService

            const responseapibookService = await bookService(params)
            const { success, message } = responseapibookService;
          
            if (success) {
                const { servieInfo } = responseapibookService;
                navigation.navigate('ConfirmOrderScreen', servieInfo)
                refRBSheet.current.close()
            } else {
                showMessage({
                    message: message,
                    type: "danger",
                });
            }


        }



    }

    const [locationPermission, setLocationPermission] = useState(null);

 

    useEffect(() => {
        check(PERMISSIONS.IOS.LOCATION_ALWAYS)
            .then((result) => {
                setLocationPermission(result);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    const requestLocationPermission = () => {


        request(PERMISSIONS.IOS.LOCATION_ALWAYS)
            .then((result) => {

                setLocationPermission(result);
            })
            .catch((error) => {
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

         
            result.then(res => {
             
                if (res) {
                    Geolocation?.getCurrentPosition(
                        position => {
                        
                            setLocation2(position);
                            geolocationSuccessCallback(position?.coords)
                        },
                        error => {
                            // See error code charts below.
                         
                            setLocation2(false);
                        },
                        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
                    );
                }
            });

        } catch (error) {
            console.log("error=======================", error);
        }

        // console.log(location);
    };




    const [isProfileEditable, setIsProfileEditable] = useState(true); // Assuming it's initially editable

  
    // Function to handle city selection
    const handleSelectCity = (city) => {
        setSelectedCity(city);
    };

    // Function to handle closing of the picker modal
    const handleSelectCityClose = () => {
        // Handle any logic you need when the modal is closed
    };
    const handleSelectDate = async (date) => {
        setSelectedDate(date);


        const selectedDate = date.Value.replace(
            "Hoy(",
            ""
        ).replace(")", "");
    


        const params2 = {
            date: selectedDate
        };

        // const responseapi = await getProfile(params)
        const responseapislot = await slotslist(params2)
        // slots

        const slots = responseapislot?.slotList.map(item => {
            const { id, minTime, maxTime } = item;
            const label = minTime + " to " + maxTime;
            const slot = {
                Id: id,
                Name: label,
                Value: label
            };

            return slot;
        });



        setslotList(slots);
    };

    // Function to handle closing of the picker modal
    const handleSelectDateClose = () => {
        // Handle any logic you need when the modal is closed
    };
    const handleSelectSlot = async (date) => {
        setSelectedSlot(date);
     


    };

    // Function to handle closing of the picker modal
    const handleSelectSlotClose = () => {
        // Handle any logic you need when the modal is closed
    };

    useEffect(() => {

        navigation.addListener('focus', () => {
            // fetchCurrentPosition()
            getLocation()
            getuserDate()
        });
        // getuserDate()
        return () => {

        }
    }, [])




    const requestPermission = async () => {
        try {
            // Request permission to access location
            const response = await Permissions.request("location");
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
                forceRequestLocation: true
            };

            Geolocation.getCurrentPosition(
                geolocationSuccessCallback(),
                geolocationErrorCallback(),
                options
            );
            // }
        } catch (error) {
            console.log(error.message);
        }
    };
    const geolocationSuccessCallback = async position => {
        try {
            const API_KEY = "AIzaSyCSvVF7WWO-Q_AAaq-ns3iZepH7jNoV1G0";

           
            setMarker(position);
            setActiveMarker('map');
            const coords = position;
            const { latitude, longitude } = coords;


            setlocation({
                lat: latitude,
                lng: longitude,
            });

            // const response = await makeRequestWithoutBaseURL(
            //   `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`
            // );

            // const { status } = response;

            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`

            axios.get(url)
                .then(response => {
                    // Handle response data
                 
                    const { results } = response.data;

                    // filtering addresses result(taking first address only)
                    const filteredResult = [results[0]];


                 
                    setaddress(filteredResult[0]?.formatted_address)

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
            error.message === "No location provider available."
        ) {
            Alert.alert(
                "",
                "Make sure your device's Location/GPS is ON",
                [{ text: "OK" }],
                { cancelable: false }
            );
        } else {
            console.log(error.code, error.message);

            Alert.alert(
                "Error",
                "Something went wrong...\nMake sure your device's Location/GPS is ON",
                [{ text: "OK" }],
                { cancelable: false }
            );
        }
    };



    const getuserDate = async () => {

        setloder(true)
        const response = await getData()


        const params = {
            userId: response?.userInfo?.userId
        };
        const params2 = {
            vehicleId: route?.params?.vehicleInfo?.vehicleId
        };

        // const responseapi = await getProfile(params)
        const responseapicity = await city(params)
        const responseApiDate = await getBookingDate(params)
        const responseApiVehicleservi = await viewVehicle(params2)
        const responseApiVehicleserviceType = await serviceType(params2)
        //  viewVehicle


        // serviceType
   

        setloder(false)
        if (responseapicity?.success) {




            // setSelectedCity({ "Id": responseapi?.profile?.cityId, "Name": responseapi?.profile?.cityName, "Value": responseapi?.profile?.cityName })

            const cities = responseapicity?.cityList.map(item => ({
                Id: item.id,
                Name: item.city,
                Value: item.city
            }));
            setcityList(cities)
            setServiceList(responseApiVehicleserviceType?.serviceTypelist)



            const bookingDates = responseApiDate?.dates.map((item, index) => ({
                Id: index,
                Name: item,
                Value: item
            }));

            setdateList(bookingDates)

        }
    }







 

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


    const hendletoCheckBox = (e) => {

    }




    const data = [
        { id: '1', title: 'Item 1' },
        { id: '2', title: 'Item 2' },
        { id: '3', title: 'Item 3' },
        { id: '4', title: 'Item 3' },
        { id: '5', title: 'Item 3' },
        { id: '6', title: 'Item 3' },
        // Add more items as needed
    ];








    const handleLocationSelect = (data, details) => {
        setSelectedLocation(details.geometry.location);
    
        setActiveMarker('search');
        // Set active marker from the search bar
        setlocation({
            lat: details.geometry.location.lat,
            lng: details.geometry.location.lng,
        });
    };

    const handleMapPress = (event) => {
        const { coordinate } = event.nativeEvent;
     

        geolocationSuccessCallback(coordinate)
        setlocation({
            lat: coordinate.latitude,
            lng: coordinate.longitude,
        });
    };

    const handleNavigateHome = async () => {
        setResenesentLaction((item) => [...item, selectedLocation])
        if (location) {
            navigation.navigate('LocationSeeting', {
                latitude: location.lat,
                longitude: location.lng,
            });
        }
    };



    const renderItem = ({ item }) => (

        <View style={{ backgroundColor: ColorPath.white, margin: 10, padding: 10, borderRadius: 10 }}>

            <View style={{ flexDirection: 'row' }}>

                <View style={{ width: '65%' }}>

                    <Text style={{ color: ColorPath.darkblue, fontSize: 15, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>{item?.name}</Text>
                    <Text style={{ color: ColorPath.gray, fontSize: 13, fontFamily: 'Lato-Regular', lineHeight: s(18), }}>Washing and Waxing Interior Cleaning, Steam Sterilized (Req. Electricity) </Text>

                    <View>
                        <Text style={{ color: ColorPath.darkblue, fontSize: 12, fontWeight: '600', fontFamily: 'Lato-Regular', lineHeight: s(18), }} onPress={() => nextClick()} >Read more</Text>
                        <View style={{ padding: 0.5, backgroundColor: ColorPath.darkblue, width: '28%' }}></View>
                    </View>


                </View>

                <View style={{ width: '35%' }}>

                    <Image style={{ height: 95, width: 110, borderRadius: 10, justifyContent: 'center', }} source={require('../assets/images/listcar_img.png')} />

                </View>

            </View>

            <View style={{ padding: 0.5, backgroundColor: ColorPath.lightblue_outline, marginTop: 10, marginBottom: 10 }} />

            <View style={{ flexDirection: 'row', marginTop: 5, marginBottom: 5 }}>

                <View style={{ width: '80%', flexDirection: 'row', alignContent: 'center' }}>

                    <Text style={{ fontSize: 14, color: ColorPath.gray }}>Price: </Text>
                    <Text style={{ fontSize: 15, color: ColorPath.gray, fontWeight: "700" }}>{item?.price}</Text>

                </View>

                <TouchableOpacity style={{ width: array.includes(item?.id) ? '18%' : '13%' }}

                    onPress={() => {

                        handleArrayUpdate(item?.id, item)
                        // refRBSheet.current.open()
                    }

                    }
                >

                    <View style={{ flexDirection: 'row', backgroundColor: array.includes(item?.id) ? "#ff3232" : ColorPath.lightblue, padding: 3, borderRadius: 5, justifyContent: "center", alignItems: "center" }}>

                        {/* <Text style={{ color: ColorPath.black, marginLeft: 3, fontSize: 13 }}> {array.includes(item?.id) ? "" : "+ "}   </Text> */}
                        <Text style={{ color: array.includes(item?.id) ? "#ffffff" : ColorPath.darkblue, marginLeft: 3, fontSize: 13, marginRight: 4, fontWeight: "600" }}>{array.includes(item?.id) ? "Remove" : "Add "}</Text>
                    </View>

                </TouchableOpacity>

            </View>

        </View>

    );
    const renderItem2 = ({ item }) => (

        <View style={{ backgroundColor: ColorPath.white, borderRadius: 10 }}>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>


                <View style={{ flex: 3 }}>
                    <Text style={{
                        fontSize: 16, marginLeft: -15, width: '70%', fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600",
                        marginLeft: 25
                    }}>{item?.name}</Text>
                </View>


                <View style={{ flex: 1, flexDirection: "row", alignItems: 'center', borderRadius: 3, justifyContent: "flex-end", }}>
                    <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>{item?.price}</Text>
                    <TouchableOpacity
                        onPress={() => {

                            handleArrayUpdate(item?.id, item)
                            // refRBSheet.current.open()
                        }

                        }>

                        <Image style={{ height: 25, width: 25, marginRight: 10 }} source={require('../assets/images/delete_red.png')} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>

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
        ls_search
    } = localizedStrings;
    const confimeOoder =()=>{

   
        if (array?.length == 0) {
   
          showMessage({
            message: ls_pleaseSelectSomeServices,
            type: "danger",
          });
        } else {
          
          refRBSheet.current.open()
        }
      }
    return (

        <View >



            {!loder && <HeaderTwo nav={navigation} title={ls_bookService} bpress={true} />}
            {loder ?
                <LodingScreen /> :

                <View style={{ marginTop: 10, marginBottom: 320 }}>
                    {/* <Text>Location Permission: {locationPermission}</Text>
          <Button title="Request Location Permission" onPress={requestLocationPermission} />
          <Button title="Request Location Permission" onPress={getLocation} /> */}


                    <FlatList
                        data={serviceList}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                    />

                    <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 10, marginBottom: 10 }}

                        onPress={() =>{confimeOoder()}}
                    // onPress={() => nextClick()}


                    >

                        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13 }}>{ls_confirmBtn}</Text></TouchableOpacity>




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
                                flex: 5
                            }
                        }}>
                        <ScrollView>

                            <View>

                                <Text style={{
                                    marginTop: 60,
                                    fontSize: 17,
                                    color: ColorPath.black,
                                    fontWeight: "500",
                                    marginLeft: 25,
                                    marginBottom: 15
                                }}>
                                    {/* Select Your Services */}
                                    {ls_selectYourService}

                                </Text>


                                <FlatList
                                    data={array2}
                                    renderItem={renderItem2}
                                    keyExtractor={item => item.id}
                                />

                             





                                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 15, marginLeft: 15, alignItems: 'center', }}
                                    // onPress={() => mapClick()}
                                    onPress={() => refRBSheet2.current.open()}
                                >

                                    <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_location_icon.png')} />

                                    <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.gray, fontWeight: "400", fontSize: 15.5 }}>{ls_selectServiceLocation}</Text>
                                </TouchableOpacity>



                                <View style={{ backgroundColor: ColorPath.blue, padding: 0.5, marginTop: 10, marginBottom: 10, height: 0.5 }}></View>


                                <View style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}>


                                    <Image style={{ height: 25, width: 25 }} source={require('../assets/images/address_icon.png')} />


                                    {/* <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "400", fontSize: 15.5 }}>Address</Text> */}
                                    <Text style={{ width: '90%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "400", fontSize: 15.5 }}>{address}</Text>
                                    {/* <Text style={{ height: 20, width: '90%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "400", fontSize: 15.5 }}>{address}</Text> */}
                                </View>

                                <View style={{ backgroundColor: ColorPath.blue, padding: 0.5, marginTop: 10, marginBottom: 10, height: 0.5 }}></View>


                                <PickerModal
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

                                        <TouchableOpacity style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}

                                            onPress={() => showModal()}
                                        >

                                            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_your_city_icon.png')} />

                                            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>{selectedCity ? selectedCity?.Name : ls_pleaseSelectYourCity}</Text>
                                        </TouchableOpacity>

                                    }

                                />
                                <View style={{ backgroundColor: ColorPath.blue, padding: 0.5, marginTop: 10, marginBottom: 10, height: 0.5 }}></View>


                               
                                {showPicker && (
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

                           
                                {showPicker2 && (
                                    <DateTimePicker
                                        testID="timePicker"
                                        value={time}
                                        mode="time" // Set mode to "time" for time picker only
                                        is24Hour={false}
                                        display="default"
                                        onChange={onChange2}
                                    />
                                )}


                              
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
                                    searchPlaceholderText="Search cities"
                                    renderSelectView={(disabled, selected, showModal) =>

                                        <TouchableOpacity style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}

                                            onPress={() => showModal()}
                                        >

                                            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_date_icon.png')} />

                                            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>{selectedDate ? selectedDate?.Name : ls_pleaseSelectServiceDate}</Text>
                                        </TouchableOpacity>

                                    }

                                />
                                <PickerModal
                                    items={slotList}
                                    selected={selectedSlot}
                                    onSelected={handleSelectSlot}
                                    onClosed={handleSelectSlotClose}
                                    disabled={!isProfileEditable}
                                    backButtonDisabled
                                    showToTopButton={true}
                                    showAlphabeticalIndex={true}
                                    autoGenerateAlphabeticalIndex={true}
                                    searchPlaceholderText="Search cities"
                                    renderSelectView={(disabled, selected, showModal) =>

                                        <TouchableOpacity style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}

                                            onPress={() => showModal()}
                                        >

                                            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_date_icon.png')} />

                                            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>{selectedSlot ? selectedSlot?.Name : ls_pleaseSelectServiceSlot}</Text>
                                        </TouchableOpacity>

                                    }

                                />
                                
                                <View style={{ borderColor: ColorPath.blue, borderWidth: 1, marginLeft: 20, marginTop: 20, marginRight: 20 }}>

                                    <TextInput style={{}} multiline placeholder="Special Instructions" />



                                </View>

                               
                                <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 30, marginBottom: 80 }}

                                    onPress={() => nextClick()}
                                >

                                    <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13 }}>{ls_confirmBtn}</Text></TouchableOpacity>

                            </View>




                        </ScrollView>
                    </RBSheet>


                    <RBSheet
                        ref={refRBSheet2}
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
                                flex: 5
                            }
                        }}>
                        <View>
                            <View style={{ height: '73%' }}>
                                <View style={{ flex: 1 }}>
                                    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1, backgroundColor: 'transparent', }}>
                                       
                                    </View>
                                    <MapView
                                        provider={PROVIDER_GOOGLE}
                                        style={styles.map}
                                        region={{
                                            latitude: marker ? marker.latitude : 27.239004201297067,
                                            longitude: marker ? marker.longitude : 75.90775564312935,
                                            latitudeDelta: 0.1,
                                            longitudeDelta: 0.1,
                                        }}
                                        onRegionChangeComplete={handleMapPress}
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
                                    </MapView>
                                    {location && (

                                        <View style={{ position: 'absolute', bottom: 16, alignSelf: 'center' }}>
                                            {/*         <TouchableOpacity
   onPress={ () => refRBSheet.current.open()} 
   style={{backgroundColor:'skyblue',padding:8,borderRadius:6}}
  >
    <Text style={{color:'black'}}>Save Location</Text>
  </TouchableOpacity> */}
                                        </View>
                                    )}

                                 

                                </View>
                            </View>

                            <View style={{ height: '30%', backgroundColor: ColorPath.white, marginTop: -10, borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                                <ScrollView>
                                    <View style={{ flexDirection: 'row', margin: 10 }}>

                                        <View style={{ width: '15%', alignContent: 'center', justifyContent: 'center', alignItems: 'center' }}>
                                            <Image style={{ width: 45, height: 45 }} source={require('../assets/images/address_icon.png')} />
                                        </View>
                                        <View style={{ width: '80%', marginLeft: 5 }}>
                                            {/* <Text style={{ color: ColorPath.darkblue, fontSize: 15, fontWeight: "600" }}>Durban</Text> */}
                                            {/* <Text style={{ color: ColorPath.gray, fontSize: 14 }}>La Maisonnette Dintevilloise, Champagne - Ardenne, 28 Grande Rue, France</Text> */}
                                            <Text style={{ color: ColorPath.gray, fontSize: 14 }}>{address}</Text>
                                        </View>

                                    </View>

                                    <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 20 }}

                                        // onPress={() => handleNavigateHome()}
                                        // onPress={() => handleNavigateHome()}
                                        onPress={() => refRBSheet2.current.close()}
                                    >

                                        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13 }}>{ls_continue}</Text></TouchableOpacity>

                                </ScrollView>
                            </View>
                        </View>
                    </RBSheet>

                </View>}




        </View>

    );

}

export default BookServiceListScreen2;


const styles = StyleSheet.create({
    map: {
        flex: 1,
    },
});