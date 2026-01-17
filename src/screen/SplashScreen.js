import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getData } from '../services/servicesm';
import { StackActions } from '@react-navigation/native';
const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    const timeout = setTimeout(() => {

      hendletonav()

      // if (!response) {
      //   // props.navigation.navigate('SignIn', {userId: getId});
      //   navigation.navigate('TourScreen');
      // } else {
      // response
      //   ? navigation.dispatch(StackActions.replace('MyTabs'))
      //   : navigation.navigate('TourScreen');
      // }

      // navigation.navigate('BookServiceScreen'); // Redirect to Login screen after 5 seconds
      // Redirect to Login screen after 5 seconds
    }, 1000);
  });

  const hendletonav = async () => {
    const response = await getData()
   
    response
      ? navigation.dispatch(StackActions.replace('MyTabs'))
      : navigation.dispatch(StackActions.replace('TourScreen'));
  }

  return (
    <View
      style={styles.container}>
      {/* <Text>Try editing me! 🎉</Text> */}
      <Image style={styles.imageStyle} source={require('../assets/images/splash.png')} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  imageStyle: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover'
  }

})
