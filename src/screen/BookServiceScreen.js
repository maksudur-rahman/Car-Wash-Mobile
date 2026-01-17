import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import ColorPath from "../assets/ColorPath";
import { CheckBox } from "react-native-elements";
import React, { useEffect, useRef, useState } from "react";
import RBSheet from "react-native-raw-bottom-sheet";
// import DatePicker from "react-native-date-picker";
import HeaderTwo from "../Component/HeaderTwo";
import { s } from "react-native-size-matters";
import { city, getBookingDate, getData } from "../services/servicesm";
import PickerModal from "react-native-picker-modal-view";

const BookServiceScreen = ({ navigation }) => {
  const [chosenDate, setChosenDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState('');
  const [checked, setChecked] = React.useState(true);
  const toggleCheckbox = () => setChecked(!checked);
  const refRBSheet = useRef();
  const [date, setDate] = useState('12-02-2024');
  const [selectedCity, setSelectedCity] = useState(null);







  const nextClick = () => {
    navigation.navigate('ConfirmOrderScreen')
  }

  const mapClick = () => {
    navigation.navigate('MapScreen')
  }

  const searchClick = () => {
    navigation.navigate('SearchScreen')
  }



  const datePicker = () => {

  }


  const [loder, setloder] = useState(false)
  const [cityList, setcityList] = useState([])
  const [dateList, setdateList] = useState([])



  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('');



  useEffect(() => {

    navigation.addListener('focus', () => {

      getuserDate()
    });
    // getuserDate()
    return () => {

    }
  }, [])



  const getuserDate = async () => {

    setloder(true)
    const response = await getData()


    const params = {
      userId: response?.userInfo?.userId
    };

    // const responseapi = await getProfile(params)
    const responseapicity = await city(params)
    const responseApiDate = await getBookingDate(params)
    //  viewVehicle



    setloder(false)
    if (responseapicity?.success) {




      // setSelectedCity({ "Id": responseapi?.profile?.cityId, "Name": responseapi?.profile?.cityName, "Value": responseapi?.profile?.cityName })

      const cities = responseapicity?.cityList.map(item => ({
        Id: item.id,
        Name: item.city,
        Value: item.city
      }));
      setcityList(cities)



      const bookingDates = responseApiDate?.dates.map((item, index) => ({
        Id: index,
        Name: item,
        Value: item
      }));

      setdateList(bookingDates)

    }
  }

  const [isProfileEditable, setIsProfileEditable] = useState(true); // Assuming it's initially editable





  // Function to handle city selection
  const handleSelectCity = (city) => {
    setSelectedCity(city);
  };

  // Function to handle closing of the picker modal
  const handleSelectCityClose = () => {
    // Handle any logic you need when the modal is closed
  };
  return (

    <View>
      <HeaderTwo nav={navigation} title={"Book Service"} bpress={true} />

      <ScrollView style={{ marginBottom: 50 }}>

        <View>

          <Text style={styles.textStyle}>
            Select Your Services
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>

            {/* <CheckBox
              checked={checked}
              onPress={toggleCheckbox}
              // Use ThemeProvider to make change for all checkbox
              iconType="material-community"
              checkedIcon="checkbox-marked"
              uncheckedIcon="checkbox-blank-outline"
              checkedColor="darkblue" /> */}

            <View style={{ flex: 3 }}>
              <Text style={{
                fontSize: 16, marginLeft: -15, width: '70%', fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600",
                marginLeft: 25
              }}>Complete Premium (Exterior, Interior,
                Plastics)</Text>
            </View>


            <View style={{ flex: 1, flexDirection: "row", alignItems: 'center', borderRadius: 3, justifyContent: "flex-end", }}>
              <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>L350</Text>
              <Image style={{ height: 25, width: 25, marginRight: 10 }} source={require('../assets/images/delete_red.png')} />
            </View>
          </View>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>

            {/* <CheckBox
              checked={checked}
              onPress={toggleCheckbox}
              // Use ThemeProvider to make change for all checkbox
              iconType="material-community"
              checkedIcon="checkbox-marked"
              uncheckedIcon="checkbox-blank-outline"
              checkedColor="darkblue" /> */}

            <View style={{ flex: 3 }}>
              <Text style={{
                fontSize: 16, marginLeft: -15, width: '70%', fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600",
                marginLeft: 25
              }}>Washing and Waxing, Interior Cleaning.</Text>
            </View>


            <View style={{ flex: 1, flexDirection: "row", alignItems: 'center', borderRadius: 3, justifyContent: "flex-end", }}>
              <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>L350</Text>
              <Image style={{ height: 25, width: 25, marginRight: 10 }} source={require('../assets/images/delete_red.png')} />
            </View>
          </View>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
 

            <View style={{ flex: 3 }}>
              <Text style={{
                fontSize: 16, marginLeft: -15, width: '70%', fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600",
                marginLeft: 25
              }}>Complete Premium (Exterior, Interior,
                Plastics)</Text>
            </View>


            <View style={{ flex: 1, flexDirection: "row", alignItems: 'center', borderRadius: 3, justifyContent: "flex-end", }}>
              <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>L350</Text>
              <Image style={{ height: 25, width: 25, marginRight: 10 }} source={require('../assets/images/delete_red.png')} />
            </View>
          </View>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>

            {/* <CheckBox
              checked={checked}
              onPress={toggleCheckbox}
              // Use ThemeProvider to make change for all checkbox
              iconType="material-community"
              checkedIcon="checkbox-marked"
              uncheckedIcon="checkbox-blank-outline"
              checkedColor="darkblue" /> */}

            <View style={{ flex: 3 }}>
              <Text style={{
                fontSize: 16, marginLeft: -15, width: '70%', fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600",
                marginLeft: 25
              }}>Complete Premium (Exterior, Interior,
                Plastics)</Text>
            </View>


            <View style={{ flex: 1, flexDirection: "row", alignItems: 'center', borderRadius: 3, justifyContent: "flex-end", }}>
              <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>L350</Text>
              <Image style={{ height: 25, width: 25, marginRight: 10 }} source={require('../assets/images/delete_red.png')} />
            </View>
          </View>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>


         
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CheckBox style={{ width: '10%' }} />
            <Text style={{ fontSize: 16, marginLeft: -15, width: '65%', marginRight: 15, fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "600" }}>and Sterilized COMBO(Let’s take care of ourselves)</Text>
            <View style={{ width: '14%', backgroundColor: '#0E2F521A', alignItems: 'center', borderRadius: 3 }}>
              <Text style={{ fontSize: 14, margin: 5, color: ColorPath.black, }}>L350</Text>
            </View></View>


          <TouchableOpacity style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center', marginBottom: 20 }}
            onPress={() => mapClick()}
          >

            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_location_icon.png')} />

            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.gray, fontWeight: "400", fontSize: 15.5, fontWeight: "600" }}>Select Service Location</Text>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}>

            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/address_icon.png')} />

            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16, }}>Address</Text>
          </View>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>

         
         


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

                <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>{selectedCity ? selectedCity?.Name : "Select Your City"}</Text>
              </TouchableOpacity>

            }

          />

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>

          <TouchableOpacity style={{ flexDirection: 'row', marginTop: 20, marginLeft: 15, alignItems: 'center' }}

            onPress={() => datePicker()}

          >

            <Image style={{ height: 25, width: 25 }} source={require('../assets/images/select_date_icon.png')} />

            <Text style={{ height: 20, width: '80%', marginLeft: 10, color: ColorPath.darkblue, fontWeight: "600", fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>Select the Date</Text>
          </TouchableOpacity>

          <View style={{ backgroundColor: ColorPath.blue, padding: 0.3, marginTop: 10, marginBottom: 10 }}></View>

          <View style={{ borderColor: ColorPath.blue, borderWidth: 1, marginLeft: 20, marginTop: 20, marginRight: 20 }}>

            <TextInput style={{}} placeholder="Special Instructions" />



          </View>

          <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 30, marginBottom: 80 }}

            onPress={() => nextClick()}
          >

            <Text style={{ color: ColorPath.white, fontWeight: 600, textAlign: 'center', marginTop: 13, fontFamily: 'Lato-Regular', lineHeight: s(18), fontSize: 16 }}>Confirm</Text></TouchableOpacity>

        </View>



      </ScrollView>

    </View>

  )

};

export default BookServiceScreen;

const styles = StyleSheet.create({

  textStyle: {
    marginTop: 10,
    // marginBottom: 50,
    fontSize: 19,
    color: ColorPath.black,
    fontWeight: "600",
    marginLeft: 25,
    marginBottom: 15
    , fontFamily: 'Lato-Regular', lineHeight: s(18)
  }

})