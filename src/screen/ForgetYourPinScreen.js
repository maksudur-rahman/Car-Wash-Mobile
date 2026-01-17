import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {useState} from 'react';
import HeaderThree from '../Component/HeaderThree';
import {forgotPassword} from '../services/servicesm';
import {showMessage} from 'react-native-flash-message';
import LoadingScreen2 from './LoadingScreen2';
import {localizedStrings} from '../localization/Locale';

const ForgetYourPinScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [loader, setLoader] = useState(false);

  const {ls_enterusername, ls_titlefor, ls_sendone, ls_forgetyour} =
    localizedStrings;

  const nextClick = () => {
    navigation.navigate('ResendPinScreen');
  };

  const hendleToSubmit = async () => {
    if (email.trim() === '') {
      // Alert.alert("", "Please enter user name", [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: 'Please enter user name',
        type: 'danger',
      });
      return;
    }

    const params = {
      email: email,
    };
    setLoader(true);
    console.log(params);
    const responseapi = await forgotPassword(params);
    setLoader(false);
    console.log(responseapi);

    if (responseapi?.success) {
      showMessage({
        message: responseapi?.message,
        type: 'success',
      });
      navigation.navigate('OTPVerifyScreen', {email: email});
    } else {
      // Alert.alert("", responseapi?.message, [{ text: "OK" }], {
      //   cancelable: false
      // });
      showMessage({
        message: responseapi?.message,
        type: 'danger',
      });
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: ColorPath.white}}>
      {loader && <LoadingScreen2 />}

      <HeaderThree nav={navigation} title={''} bpress={true} />
      <Text style={styles.headingTitle1}>{ls_forgetyour}</Text>
      <Text style={styles.headingTitle2}>Pin</Text>

      <View style={styles.edittextStyle}>
        <Text
          style={{
            width: 150,
            marginLeft: 15,
            marginTop: -10,
            backgroundColor: ColorPath.white,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 500,
            color: ColorPath.black,
          }}>
          {ls_titlefor}
        </Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            style={{width: 20, height: 20, marginBottom: 5, marginLeft: 10}}
            source={require('../assets/images/user_icon.png')}
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.inputs}
            placeholder={ls_enterusername}
          />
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
        onPress={() => hendleToSubmit()}
        // onPress={() => nextClick()}
      >
        <Text
          style={{
            color: ColorPath.white,
            fontWeight: 500,
            textAlign: 'center',
            marginTop: 13,
          }}>
          {ls_sendone}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForgetYourPinScreen;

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

  inputs: {
    height: 40,
    marginRight: 16,
    borderBottomColor: '#000',
    flex: 1,
    color: '#000',
    marginLeft: 5,
  },
});
