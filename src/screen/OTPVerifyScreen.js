import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import OTPTextInput from 'react-native-otp-textinput';
import HeaderThree from '../Component/HeaderThree';
import {useState} from 'react';
import {tmpLogin} from '../services/servicesm';
import {showMessage} from 'react-native-flash-message';
import {localizedStrings} from '../localization/Locale';

const OTPVerifyScreen = ({navigation, route}) => {
  const {ls_submit} = localizedStrings;

  const [userPin, setUserPin] = useState('');
  const [loader, setLoader] = useState(false);

  const {email} = route?.params;

  // tmpLogin

  const nextClick = async () => {
    if (!userPin) {
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // })

      showMessage({
        message: 'Please enter a 4-digit Numeric PIN',
        type: 'danger',
      });
    } else if (userPin?.length < 4) {
      // Alert.alert("", ls_pleaseEnterUserName, [{ text: "OK" }], {
      //   cancelable: false
      // })

      showMessage({
        message: 'Please enter a 4-digit Numeric PIN',
        type: 'danger',
      });
    } else {
      const params = {
        email: email,
        tmppin: userPin,
      };
      setLoader(true);
      const responseapi = await tmpLogin(params);
      setLoader(false);

      // navigation.navigate('MyTabs')

      if (responseapi?.success) {
        const {userInfo} = responseapi;

        showMessage({
          message: responseapi?.message,
          type: 'success',
        });
        navigation.navigate('ResendPinScreen', {
          email: email,
          userPin,
          userInfo,
        });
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

  return (
    <View style={{flex: 1, backgroundColor: ColorPath.white}}>
      <HeaderThree nav={navigation} title={''} bpress={true} />
      <Text style={styles.headingTitle1}>Otp</Text>
      <Text style={styles.headingTitle2}>Verification</Text>

      <View style={styles.inputContainer}>
        <OTPTextInput
          textInputStyle={{borderBottomWidth: 1}}
          handleTextChange={e => {
            setUserPin(e);
          }}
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
          {ls_submit}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OTPVerifyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  imageStyle: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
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
    marginBottom: 20,
  },
  headingTitle1: {
    fontSize: s(22),
    marginTop: s(10),
    marginLeft: s(20),
    color: ColorPath.black,
    fontFamily: 'Lato-Regular',
    lineHeight: s(24),
  },
  headingTitle2: {
    fontSize: s(38),
    marginTop: s(1),
    marginLeft: s(20),
    color: ColorPath.black,
    fontWeight: '500',
    fontFamily: 'Lato-Bold',
    lineHeight: s(44),
  },
});
