import { StyleSheet, Image, Text, View, SafeAreaView, BackHandler, ToastAndroid } from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import AppIntroSlider from 'react-native-app-intro-slider';
import ImagePath from '../assets/ImagePath';
import { s } from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import LinearGradient from 'react-native-linear-gradient';
import { TouchableOpacity } from 'react-native';
// \n future life events
const IntroScreen = props => {

  const [value, setValue] = useState()



  var backPressed = 0;
  useEffect(() => {
    const backAction = () => {
      if (props.navigation.isFocused()) {
        if (backPressed > 0) {
          BackHandler.exitApp();
          backPressed = 0;
        } else {
          backPressed++;
          ToastAndroid.show('Tap again to exit App', ToastAndroid.SHORT);
          setTimeout(() => {
            backPressed = 0;
          }, 2000);
          return true;
        }
      }
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);
  const slides = [
    {
      key: 1,
      title: 'Good Morning App',
      // text: 'Welcome to ',
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around.",
      // text1: '(Here is Solution Know)',
      image: ImagePath.tourScreenImage1,
      backgroundColor: '#22bcb5',
    },

    {
      key: 2,
      title: '',
      // text: 'Get Your Daily Prediction by  \n Your Body Vibration',
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around.",
      image: ImagePath.tourScreenImage2,
      // image: ImagePath.tourScreenImage1,
      backgroundColor: '#febe29',
    },
    {
      key: 3,
      title: '',
      // text: 'Focus on Your mind ',
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around.",
      image: ImagePath.tourScreenImage3,
      // image: require(ImagePath.tourScreenImage1),
      backgroundColor: '#22bcb5',
    },
    // {
    //   key: 4,
    //   title: 'Good Morning App',
    //   text: 'Share and Refer ',
    //   text2: 'to your friends and Family \n& Earn Money',
    //   image: require(ImagePath.tourScreenImage1),
    //   backgroundColor: '#59b2ab',
    // },
  ];

  // const renderItem = ({item}) => {
  //   return (
  //     <View style={styles.slide}>
  //       {/* <Text style={styles.title}>{item.title}</Text> */}
  //       <Image source={item.image} style={styles.image} />
  //       <Text style={styles.text}>{item.text}<Text style={styles.text1}>{item?.title}</Text></Text>
  //       <Text style={styles.text}>{item.text2}</Text>
  //       {/* {item.text1 ? (
  //         <Text style={styles.text1}>{item.text1}</Text>
  //       ) : (
  //         <View></View>
  //       )} */}
  //     </View>
  //   );
  // };
  const renderItem = ({ item }) => {
    return (
      <View key={item.id} style={[styles.ab_view,]}>

        <View style={{ width: '100%', height: '90%' }}>
          <Image style={styles.ice} source={item.image} />
        </View>

        <LinearGradient
          start={{ x: 0, y: 1 }} end={{ x: 0, y: 0 }}
          colors={['#000000', '#000000', '#00000020',]}
          style={{
            width: "100%",
            height: '10%',
            justifyContent: 'center',
            alignItems: 'center',
            position: "absolute",
            bottom: 0
          }}>

          {/* <Text style={[styles.wel_text, { marginLeft: value == "1" ? 20 : 0,marginTop:100 }]}>{item.text}</Text>
          <Text style={[styles.lorem, { marginLeft: value == "1" ? 20 : 0 }]}>{item.lorem}</Text> */}

          {/* <TouchableOpacity

                  // onPress={() => {
                  //   navigation.navigate('Tour2Screen')
                  //   value == "2" ?
                  //     navigation.navigate('Tour2Screen')
                  //     : swiper_ref.current.scrollBy(1)
                  // }}
                >
                  <Image style={{ height: 70, width: 70, margin: 10, alignSelf: 'center', marginBottom: 60 }} source={require('../assets/images/tour_btn.png')} />

                </TouchableOpacity> */}
          <View style={{ height: 70, width: 70, margin: 10, alignSelf: 'center', marginBottom: 60 }}></View>

        </LinearGradient>

        <View style={{ backgroundColor: ColorPath.black }}>




        </View>

      </View>
    );
  };

  const renderNextButton = () => {
    return (
      <View style={styles.buttonCircle}>
        {/* <Icon
          name="arrow-forward-sharp"
          color="rgba(255, 255, 255, .9)"
          size={24}
        /> */}
        <Image style={{ height: 70, width: 70,  alignSelf: 'center'}} source={require('../assets/images/tour_btn.png')} />
      </View>
    );
  };
  const renderDoneButton = () => {
    return (
      <View style={styles.buttonCircle}>
        {/* <Icon name="md-checkmark" color="rgba(255, 255, 255, .9)" size={24} /> */}
        <Image style={{ height: 70, width: 70,  alignSelf: 'center' }} source={require('../assets/images/tour_btn.png')} />
      </View>
    );
  };

  const onDone = () => {

    // console.log("Give New Look to \nYour Car");
    props.navigation.navigate('SelectLanguageScreen');

    // User finished the introduction. Show real app through
    // navigation or simply by controlling state
    // this.setState({ showRealApp: true });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={styles.Header}>
      
      </View> */}
      <AppIntroSlider
        data={slides}
        renderDoneButton={renderDoneButton}
        renderNextButton={renderNextButton}
        skipLabel={renderDoneButton}
        bottomButton
        // showSkipButton
        // showPrevButton
        renderItem={renderItem}
        onDone={onDone}
        dotStyle={{ borderWidth: 1, borderColor: '#000000' }}
        activeDotStyle={{ backgroundColor: '#000000' }}
      />
      {/*  */}
    </SafeAreaView>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    // alignItems: 'center',
  },
  slide: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    margin: 20,
    fontSize: 22,

    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transprint',
    color: 'black',
    fontWeight: '600',
  },
  buttonCircle: {
    width: "100%",
    height: 100,
    // backgroundColor: '#FABC01',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    // position: 'absolute',
    // top: -51,
    // right: 160
  },

  image: {
    width: 380,
    height: 380,
    // marginTop: 20,
    marginBottom: 30,
  },
  text: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: '600',
  },
  text1: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: '800',
  },

  Header: {
    // flex: 1,
    width: '100%',
    height: 57,
    backgroundColor: '#FABC01',
  },
  main: {
    flex: 1,

  },
  ab_view: {
    flex: 1,
    backgroundColor: "#000000"
  },

  head_text: {
    fontSize: '30@s',
    fontWeight: 'bold',
    color: '#000',
    marginLeft: '12@s',
    letterSpacing: 1
  },
  ice: {
    height: '100%',
    width: '100%',

  },
  wel_text: {
    fontSize: s(33),
    marginTop: '10@s',
    textAlign: 'center',
    fontWeight: 600,
    color: ColorPath.white

  },
  lorem: {
    color: ColorPath.white,
    marginTop: '5@s',
    textAlign: 'center',
    fontSize: s(14),

  },
  button: {
    // backgroundColor:'red',
    // marginTop: 'auto',
    // alignSelf:'flex-end',
    position: 'absolute',
    right: 0,
    bottom: '25@s'
  },
});
