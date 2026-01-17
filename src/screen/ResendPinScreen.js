import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { s } from "react-native-size-matters";
import ColorPath from "../assets/ColorPath";
import OTPTextInput from "react-native-otp-textinput";
import HeaderThree from "../Component/HeaderThree";
import { changePin } from "../services/servicesm";
import { useState } from "react";
import { showMessage } from "react-native-flash-message";

const ResendPinScreen = (props) => {
  const { navigation } = props
  const nextClick = () => {
    navigation.navigate('LoginScreen')
  }

  const { email ,userPin ,userInfo } = props?.route?.params
 

  const [pin, setpin] = useState("")
  const [confirmpin, setconfirmpin] = useState("")
  const [loader, setLoader] = useState(false)


  function isValidPIN(pin) {
    const pattern = /^\d{4}$/;
    return pattern.test(pin);
  }

  const hendletosubmit = async () => {
    // changePin

    if (!isValidPIN(pin.trim())) {
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // })

      showMessage({
        message: "Please enter a 4-digit Numeric PIN",
        type: "danger",
      });
    } else if (!isValidPIN(confirmpin.trim())) {
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // })

      showMessage({
        message: "Please enter a 4-digit Confirm PIN",
        type: "danger",
      });
    } else if (pin !== confirmpin) {
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // })

      showMessage({
        message: "New and Confirm PIN doesn't match",
        type: "danger",
      });
    } else {



      const params = {


        userId: userInfo?.userId,
        password: pin,
        tempPin: userPin

      };

 
      setLoader(true)
      const responseapi = await changePin(params)
      setLoader(false)


      // navigation.navigate('MyTabs')
 
      if (responseapi?.success) {
        // const { userInfo } = response;

     
        showMessage({
          message: responseapi?.message,
          type: "success",
        })
        props?.navigation.navigate('LoginScreen',)
      } else {
        // Alert.alert("", responseapi?.message, [{ text: "OK" }], {
        //   cancelable: false
        // });
        showMessage({
          message: responseapi?.message,
          type: "danger",
        });
      }
    }
  }



  return (
    <View style={{ flex: 1, backgroundColor: ColorPath.white }}>
      <HeaderThree nav={navigation} title={""} bpress={true} />
      <Text style={styles?.headingTitle1}>Reset</Text>
      <Text style={styles?.headingTitle2}>Pin</Text>


      <View style={styles.edittextStyle}>
        <Text style={{ width: 30, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Pin</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/lock_icon.png')} />
          <TextInput onChangeText={(e) => setpin(e)} style={styles.inputField} placeholder="Enter pin" />
        </View></View>

      <View style={styles.edittextStyle}>
        <Text style={{ width: 80, marginLeft: 15, marginTop: -10, backgroundColor: ColorPath.white, textAlign: 'center', fontSize: 14, fontWeight: 500, color: ColorPath.black }}>Confirm Pin</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image style={{ width: 20, height: 20, marginBottom: 5, marginLeft: 10 }} source={require('../assets/images/lock_icon.png')} />
          <TextInput onChangeText={(e) => { setconfirmpin(e) }} style={styles.inputField} placeholder="Enter confirm pin" />
        </View></View>

      <TouchableOpacity onPress={()=>{hendletosubmit()}} style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 20 }}>

        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13 }}>Confirm</Text></TouchableOpacity>

    </View>
  );
};

export default ResendPinScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  imageStyle: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover'
  },

  edittextStyle: {
    borderRadius: s(10),
    borderColor: ColorPath.gray_outline,
    borderWidth: 1,
    marginLeft: s(18),
    marginRight: s(18),
    marginTop: s(30),

  },
  inputContainer: {
    marginVertical: '10@vs',
    width: '80%',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20
  }

  ,

  headingTitle1: {
    fontSize: s(22), marginTop: s(10), marginLeft: s(20), color: ColorPath.black, fontFamily: 'Lato-Regular', lineHeight: s(24)
  },
  headingTitle2: {
    fontSize: s(38), marginTop: s(1), marginLeft: s(20), color: ColorPath.black, fontWeight: "500", fontFamily: 'Lato-Bold', lineHeight: s(44)
  },
  inputs: {
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    flex: 1,
    color: '#000',
    marginLeft: 5
  },
})