import { Image, Text, View, TouchableOpacity, ImageBackground, StatusBar } from 'react-native'
import React, { useRef, useState } from 'react';
import { s, ScaledSheet, } from 'react-native-size-matters';
import ImagePath from '../assets/ImagePath';
import Swiper from 'react-native-swiper';
import ColorPath from '../assets/ColorPath';
import LinearGradient from 'react-native-linear-gradient';
// import fonts from '../assets/fonts';

const Tour3Screen = ({ navigation }) => {

  const [value, setValue] = useState()
  const swiper_ref = useRef(null)
  const handleChange = index => {
    setValue(index)
  }

  const box = [

    {
      img: ImagePath.tourScreenImage3,
      id: 3,
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around."
    },
    {
      img: ImagePath.tourScreenImage2,
      id: 2,
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around."
    },
    {
      img: ImagePath.tourScreenImage1,
      id: 1,
      text: "Give New Look to \nYour Car",
      lorem: "Experience the power of perfect \nfoam with the most luxurious \nwash around."
    },

  ]

  return (
    <View style={styles.main}>
      <StatusBar
        backgroundColor='transparent'
        barStyle="dark-content"
        translucent={true}
      />

      <Swiper style={{ flex: 1 }}
        loop={false}
        autoplay={true}
        showsButtons={false}
        onIndexChanged={(text) => handleChange(text)}
        ref={swiper_ref}
        paginationStyle={{ justifyContent: 'flex-start', alignItems: 'flex-end' }}
        dotStyle={{ marginTop: s(-350) }}
        activeDotStyle={{ backgroundColor: "#000", width: s(8), height: s(8), marginTop: s(-350) }}
      >
        {
          box.map(item => (
            <View key={item.id} style={[styles.ab_view,]}>

              <View style={{ width: '100%', height: '70%' }}>
                <Image style={styles.ice} source={item.img} />
              </View>

              <LinearGradient
                start={{ x: 0, y: 1 }} end={{ x: 0, y: 0 }}
                colors={['#000000', '#000000', '#000000']}
                style={{ height: '36%', justifyContent: 'center', alignItems: 'center', }}>

                <Text style={[styles.wel_text, { marginLeft: value == "1" ? 20 : 0 }]}>{item.text}</Text>
                <Text style={[styles.lorem, { marginLeft: value == "1" ? 20 : 0 }]}>{item.lorem}</Text>

                <TouchableOpacity

                  onPress={() => {
                    navigation.navigate('SelectLanguageScreen')
                    value == "2" ?
                      navigation.navigate('SelectLanguageScreen')
                      : swiper_ref.current.scrollBy(1)
                  }}
                >
                  <Image style={{ height: 70, width: 70, margin: 10, alignSelf: 'center', marginBottom: 60 }} source={require('../assets/images/tour_btn.png')} />

                </TouchableOpacity>

              </LinearGradient>

              <View style={{ backgroundColor: ColorPath.black }}>




              </View>

            </View>
          ))
        }

      </Swiper>
      {/*  <TouchableOpacity
          style={styles.button}
          onPress={() => {
            value == "2" ?
              navigation.navigate('ProfileSetUp')
              : swiper_ref.current.scrollBy(1)
          }}
        >
          <Text style={{ marginRight: 20, color: '#000' }}>Skip</Text>
        </TouchableOpacity>
   */}
    </View>
  )
}

export default Tour3Screen;

const styles = ScaledSheet.create({
  main: {
    flex: 1,

  },
  ab_view: {
    flex: 1,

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

})