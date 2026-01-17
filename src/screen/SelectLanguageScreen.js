import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {useEffect, useState} from 'react';
import {localizedStrings} from '../localization/Locale';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {showMessage} from 'react-native-flash-message';

const {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
} = require('react-native');

const SelectLanguageScreen = ({navigation}) => {
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const loadLanguage = async () => {
    try {
      const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');

      if (selectedLanguage) {
        if (selectedLanguage == 'en-IN') {
          setSelectedLanguage('en');
        } else {
          setSelectedLanguage('sp');
        }
        // localizedStrings.setLanguage(selectedLanguage);
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  };

  // Call loadLanguage during app startup to set the language

  useEffect(() => {
    loadLanguage();
    return () => {};
  }, []);

  const {ls_pleaseEnterUserName, ls_pleaseEnter4DigitNumericPIN} =
    localizedStrings;

  const nextClick = () => {
    if (selectedLanguage) {
      navigation.navigate('LoginScreen');
    } else {
      showMessage({
        message: 'please select your language',
        type: 'danger',
      });
    }
  };

  /* //   const handleLanguageSelect = async (language) => {
  //     setSelectedLanguage(language);
  //     await AsyncStorage.setItem('selectedLanguage', language);
  //     i18n.changeLanguage(language);
  // }; */
  /* useEffect(() => {
      initializeLanguage();
  }, []); */

  /* const initializeLanguage = async () => {
      const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');
      if (selectedLanguage) {
          setSelectedLanguage(selectedLanguage);
      }
  }; */

  const hendleto9language = async e => {
    setSelectedLanguage(e);
    if (e == 'sp') {
      localizedStrings.setLanguage('es-HN');
      await AsyncStorage.setItem('selectedLanguage', 'es-HN');
    } else {
      localizedStrings.setLanguage('en-IN');
      await AsyncStorage.setItem('selectedLanguage', 'en-IN');
    }
  };

  const setLanguage = languageCode => {
    localizedStrings.setLanguage(languageCode);
  };

  return (
    <View>
      <Text style={styles.textStyle}>
        {selectedLanguage == 'sp' ? 'Seleccione el idioma' : 'Select Language'}
      </Text>

      <View style={styles.cardStyle}>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity
            onPress={() => {
              hendleto9language('sp');
            }}
            style={
              selectedLanguage == 'sp'
                ? styles.spanishCardStyle
                : styles.englishCardStyle
            }>
            {selectedLanguage == 'sp' && (
              <Image
                style={{
                  height: 30,
                  width: 30,
                  borderRadius: 4,
                  position: 'absolute',
                  top: -10,
                  right: -10,
                }}
                source={require('../assets/images/right.png')}></Image>
            )}
            <Image
              style={{height: 35, width: 57, borderRadius: 4}}
              source={require('../assets/images/spain_flag.png')}></Image>
            <Text
              style={{
                fontSize: s(15),
                fontFamily: 'Lato-Bold',
                lineHeight: s(24),
                fontWeight: 600,
                color: ColorPath.black,
                marginTop: 30,
              }}>
              Spanish
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              hendleto9language('en');
            }}
            style={
              selectedLanguage == 'en'
                ? styles.spanishCardStyle
                : styles.englishCardStyle
            }>
            {selectedLanguage == 'en' && (
              <Image
                style={{
                  height: 30,
                  width: 30,
                  borderRadius: 4,
                  position: 'absolute',
                  top: -10,
                  right: -10,
                }}
                source={require('../assets/images/right.png')}></Image>
            )}
            <Image
              style={{height: 35, width: 57, borderRadius: 4}}
              source={require('../assets/images/uk_flag.png')}></Image>
            <Text
              style={{
                fontSize: s(15),
                fontFamily: 'Lato-Bold',
                lineHeight: s(24),
                fontWeight: 600,
                color: ColorPath.black,
                marginTop: 30,
              }}>
              English
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={{
            margin: 5,
            backgroundColor: ColorPath.darkblue,
            height: 45,
            marginLeft: 25,
            marginRight: 25,
            borderRadius: 5,
            marginTop: 30,
          }}
          // onPress={()=> navigation.navigate('LoginScreen')}
          onPress={() => nextClick()}>
          <Text
            style={{
              color: ColorPath.white,
              fontWeight: 500,
              textAlign: 'center',
              marginTop: 13,
            }}>
            {selectedLanguage == 'sp' ? 'Próxima' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectLanguageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  imageStyle: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    elevation: '1',
  },

  textStyle: {
    fontSize: s(19),
    fontFamily: 'Lato-Bold',
    lineHeight: s(24),
    marginTop: s(60),
    marginLeft: s(20),
    marginRight: s(20),
    marginBottom: s(20),
    fontWeight: '600',
    color: ColorPath.black,
    textAlign: 'center',
  },

  cardStyle: {
    height: 290,
    width: '100',
    margin: s(20),
    borderRadius: s(10),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
  },

  spanishCardStyle: {
    height: s(120),
    width: '40%',
    marginTop: s(20),
    marginLeft: s(15),
    marginRight: s(10),
    borderRadius: s(8),
    borderWidth: s(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    borderColor: ColorPath.lightblue,
    backgroundColor: ColorPath.lightblue,
  },

  englishCardStyle: {
    height: s(120),
    width: '40%',
    marginTop: s(20),
    marginLeft: s(15),
    marginRight: s(10),
    borderRadius: s(8),
    borderWidth: s(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
  },

  buttonStyle: {
    height: s(160),
    width: '40%',
    marginTop: s(20),
    marginLeft: s(10),
    marginRight: s(10),
    borderRadius: s(10),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.darkblue,
  },
});
