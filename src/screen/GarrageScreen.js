import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {
  deleteVehicle,
  getData,
  slider,
  viewVehicle,
} from '../services/servicesm';
import {useEffect, useRef, useState} from 'react';
import React from 'react';
import {localizedStrings} from '../localization/Locale';
import HeaderOne from '../Component/HeaderOne';
import {BackHandler, Dimensions, StatusBar, ToastAndroid} from 'react-native';
import {FloatingAction} from 'react-native-floating-action';
import Carousel from 'react-native-snap-carousel';
// import Snackbar from 'react-native-snackbar';
import Modal from 'react-native-modal';
const {
  View,
  Image,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} = require('react-native');
import FlashMessage, {
  showMessage,
  hideMessage,
} from 'react-native-flash-message';
import LodingScreen from './LodingScreen';

// Optimized Image Component with loading state and caching
const VehicleImage = ({uri}) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <View
      style={{
        height: 140,
        width: '94%',
        marginTop: 10,
        marginLeft: 10,
        borderRadius: 10,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
      {imageLoading && !imageError && (
        <ActivityIndicator size="small" color={ColorPath.darkblue} />
      )}
      {imageError ? (
        <Image
          style={{
            height: 140,
            width: '100%',
            borderRadius: 10,
          }}
          source={require('../assets/images/listcar_img.png')}
          resizeMode="cover"
        />
      ) : (
        <Image
          style={{
            height: 140,
            width: '100%',
            borderRadius: 10,
            position: imageLoading ? 'absolute' : 'relative',
            opacity: imageLoading ? 0 : 1,
          }}
          source={{uri: uri}}
          onLoadStart={() => setImageLoading(true)}
          onLoadEnd={() => setImageLoading(false)}
          onError={() => {
            setImageError(true);
            setImageLoading(false);
          }}
          resizeMode="cover"
          cache="force-cache"
        />
      )}
    </View>
  );
};

const GarrageScreen = ({navigation}) => {
  const {ls_home} = localizedStrings;
  const [loader, setLoader] = useState(false);
  const [vehicleList, setVehicleList] = useState([]);
  const [sliderList, setSliderList] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    navigation.addListener('focus', () => {
      getUserDate();
    });
    return () => {};
  }, []);

  var backPressed = 0;
  useEffect(() => {
    const backAction = () => {
      if (navigation.isFocused()) {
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

  const {
    ls_bookService,
    ls_deleteTitle,
    ls_deleteMessage,
    ls_cancel,
    ls_ok,
    ls_AddedVehicle,
    ls_AddedVehicle2,
    ls_ViewAll,
    ls_Washingservise,
    ls_specialservice,
  } = localizedStrings;

  const getUserDate = async () => {
    setLoader(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    const responseApi = await viewVehicle(params);
    const responseApiSlider = await slider(params);
    //  viewVehicle
    setLoader(false);
    setVehicleList(responseApi?.vehicleList);

    if (responseApiSlider?.success) {
      setSliderList(responseApiSlider?.serviceCatInfo);
    }
  };

  const [vehicleId, setvehicleId] = useState('');

  const handleDeleteVehicle = e => {
    setvehicleId(e?.vehicleId);
    setModalVisible(true);
    // showMessage({
    //   message: "Simple message",
    //   type: "success",
    // });

    // Snackbar.show({
    //   text: 'Hello world',
    //   duration: Snackbar.LENGTH_SHORT,
    //   rlt: true,
    //   textColor: '#fff',
    //   position: Snackbar.POSITION_TOP,
    //   backgroundColor: 'green',
    // });

    // Alert.alert(
    //   ls_deleteTitle,
    //   ls_deleteMessage,
    //   [
    //     { text: ls_cancel, style: "cancel" },
    //     { text: ls_ok, onPress: handleDeleteOkPress }
    //   ],
    //   { cancelable: false }
    // );
  };

  const handleDeleteOkPress = async () => {
    try {
      const response = await getData();

      const params = {
        userId: response?.userInfo?.userId,
        vehicleId: vehicleId,
      };
      const responseApi = await deleteVehicle(params);

      const {success, message} = responseApi;

      if (success) {
        // refreshing list
        setModalVisible(false);
        await getUserDate();

        showMessage({
          message: message,
          type: 'success',
        });

        // Success Toast
        // showToast(message);
      } else {
        showMessage({
          message: message,
          type: 'danger',
        });
        // this.setState({ status: message, vehicles: null, isLoading: false });
      }
      // deleteVehicle
      // await props.deleteVehicleCallback(props.item.vehicleId);
    } catch (error) {
      console.log(error.message);
      showMessage({
        message:
          'An error occurred while deleting the vehicle. Please try again later.',
        type: 'danger',
      });
    }
  };

  // const renderItem = ({ item }) => (
  //   <Image style={{ height: 150, width: width - 110, marginTop: 5, marginLeft: -50, marginRight: 10, borderRadius: 10 }}
  //   // source={require('../assets/images/top_banner_img.png')}
  //   source={{ uri: item.image }}
  //   ></Image>
  // );

  const renderItem = ({item}) => {
    const [imageLoading, setImageLoading] = React.useState(true);
    const [imageError, setImageError] = React.useState(false);
    
    return (
      <View style={{
        height: 150,
        width: width-20,
        marginTop: 5,
        marginRight: 10,
        borderRadius: 10,
        marginLeft:10,
        marginRight:10,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        {imageLoading && (
          <ActivityIndicator size="small" color={ColorPath.darkblue} />
        )}
        <Image
          style={{
            height: 150,
            width: width-20,
            borderRadius: 10,
            position: imageLoading ? 'absolute' : 'relative',
            opacity: imageLoading ? 0 : 1,
          }}
          source={{uri: item.image}}
          onLoadStart={() => setImageLoading(true)}
          onLoadEnd={() => setImageLoading(false)}
          onError={() => {
            setImageError(true);
            setImageLoading(false);
          }}
          resizeMode="cover"
          cache="force-cache"
        />
      </View>
    );
  };

  const addedVehicleItem = ({item}) => (
    <View style={styles.spanishCardStyle}>
      <View style={{flexDirection: 'row'}}>
        <Image
          style={{
            height: 100,
            width: 110,
            marginTop: 10,
            marginLeft: 10,
            borderRadius: 10,
          }}
          source={require('../assets/images/listcar_img.png')}></Image>
        {/* <Image style={{ height: 100, width: 110, marginTop: 10, marginLeft: 10, borderRadius: 10 }} source={{ uri: item.vehicleImg }}></Image> */}

        <View style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
          <View style={{width: '60%'}}>
            <View style={{flexDirection: 'column', marginLeft: 10, height: 70}}>
              <Text
                style={{
                  marginTop: 13,
                  fontSize: 17,
                  fontWeight: 400,
                  color: ColorPath.black,
                  fontFamily: 'Lato-Regular',
                  lineHeight: s(16),
                }}>
                Car Wash Garage
              </Text>
              <Text
                style={{
                  marginTop: 1,
                  fontSize: 14,
                  fontWeight: 400,
                  color: ColorPath.gray,
                  fontFamily: 'Lato-Regular',
                  lineHeight: s(16),
                }}>
                Car Wash Garage
              </Text>
              {/* <Text style={{ marginTop: 13, fontSize: 17, fontWeight: 400, color: ColorPath.black, fontFamily: 'Lato-Regular', lineHeight: s(24)
}}>{item?.vehicleBrand}</Text>
  <Text style={{ marginTop: 1, fontSize: 14, fontWeight: 400, color: ColorPath.gray, fontFamily: 'Lato-Regular', lineHeight: s(24)
}}>{item?.modal}</Text> */}
              {/* <Text style={{ marginTop: 1, fontSize: 14, fontWeight: 400, color: ColorPath.dark_green }}>Edit</Text> */}
            </View>

            <View
              style={{flexDirection: 'row', marginLeft: 1, marginBottom: 10}}>
              <TouchableOpacity
                onPress={() => {
                  navigation?.navigate('BookServiceListScreen');
                }}
                style={{
                  backgroundColor: ColorPath.blue,
                  borderWidth: 1,
                  borderColor: ColorPath.blue,
                  borderRadius: 6,
                  marginLeft: 10,
                  marginTop: 5,
                }}>
                <Image
                  style={{height: 19, width: 20, margin: 5}}
                  source={require('../assets/images/car_shine_icon.png')}
                />
              </TouchableOpacity>

              <View
                style={{
                  backgroundColor: ColorPath.blue,
                  borderWidth: 1,
                  borderColor: ColorPath.blue,
                  borderRadius: 6,
                  marginLeft: 7,
                  marginTop: 5,
                }}>
                <Image
                  style={{height: 19, width: 20, margin: 5}}
                  source={require('../assets/images/car_repair_icon.png')}
                />
              </View>
            </View>
          </View>

          {/* btn */}
          <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
            <TouchableOpacity
              onPress={() => {
                handleDeleteVehicle(item);
              }}
              style={{
                backgroundColor: ColorPath.lightblue,
                borderWidth: 1,
                borderColor: ColorPath.darkblue_outline,
                borderRadius: 6,
                marginLeft: 10,
                marginTop: 14,
              }}>
              <Image
                style={{height: 15, width: 15, margin: 5}}
                source={require('../assets/images/delete_icon.png')}
              />
            </TouchableOpacity>

            <View
              style={{
                backgroundColor: ColorPath.lightblue,
                borderWidth: 1,
                borderColor: ColorPath.darkblue_outline,
                borderRadius: 6,
                marginLeft: 10,
                marginTop: 5,
              }}>
              <Image
                style={{height: 15, width: 15, margin: 5}}
                source={require('../assets/images/edit_icon.png')}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
  const addedVehicleItemNew = ({item}) => (
    <View style={styles.spanishCardStyle}>
      <View style={{flexDirection: 'column'}}>
        {/* <Image style={{ height: 100, width: "94%", marginTop: 10, marginLeft: 10, borderRadius: 10 }} source={require('../assets/images/car.png')}></Image> */}
        <VehicleImage uri={item.vehicleImg} />
        {/* <Image style={{ height: 100, width: 110, marginTop: 10, marginLeft: 10, borderRadius: 10 }} source={{ uri: item.vehicleImg }}></Image> */}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            marginBottom: 4,
          }}>
          <View style={{width: '60%'}}>
            <View style={{flexDirection: 'column', marginLeft: 10, height: 70}}>
              {/* <Text style={{
                marginTop: 13, fontSize: 17, fontWeight: 400, color: ColorPath.black, fontFamily: 'Lato-Regular', lineHeight: s(16)
              }}>Car Wash Garage</Text>
              <Text style={{
                marginTop: 1, fontSize: 14, fontWeight: 400, color: ColorPath.gray, fontFamily: 'Lato-Regular', lineHeight: s(16)
              }}>Car Wash Garage</Text> */}
              <Text
                style={{
                  marginTop: 13,
                  fontSize: 17,
                  fontWeight: 400,
                  color: ColorPath.black,
                  fontFamily: 'Lato-Regular',
                  lineHeight: s(24),
                }}>
                {item?.vehicleBrand}
              </Text>
              <Text
                style={{
                  marginTop: 1,
                  fontSize: 14,
                  fontWeight: 400,
                  color: ColorPath.gray,
                  fontFamily: 'Lato-Regular',
                  lineHeight: s(24),
                }}>
                {item?.modal}
              </Text>
              {/* <Text style={{ marginTop: 1, fontSize: 14, fontWeight: 400, color: ColorPath.dark_green }}>Edit</Text> */}
            </View>
          </View>

          {/* btn */}
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => {
                navigation?.navigate('AddVehicle', {vehicleInfo: item});
              }}
              style={{
                backgroundColor: ColorPath.lightblue,
                borderWidth: 1,
                borderColor: ColorPath.darkblue_outline,
                borderRadius: 6,
                marginLeft: 10,
                marginTop: 14,
                height: 30,
              }}>
              <Image
                style={{height: 18, width: 16, margin: 5}}
                source={require('../assets/images/edit_icon.png')}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                handleDeleteVehicle(item);
              }}
              style={{
                backgroundColor: ColorPath.lightblue,
                borderWidth: 1,
                borderColor: ColorPath.darkblue_outline,
                borderRadius: 6,
                marginLeft: 10,
                marginTop: 14,
                height: 30,
                width: 30,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                style={{height: 18, width: 16, margin: 'auto'}}
                source={require('../assets/images/delete_icon.png')}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{height: 1, backgroundColor: '#BFC4CA'}}></View>

        <View
          style={{
            flexDirection: 'row',
            marginLeft: 1,
            marginBottom: 10,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <TouchableOpacity
              onPress={() => {
                navigation?.navigate('BookServiceListScreen', {
                  vehicleInfo: item,
                });
              }}
              style={{
                borderRadius: 6,
                marginLeft: 10,
                marginTop: 5,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {/* <TouchableOpacity onPress={() => { navigation?.navigate("MapTest", { vehicleInfo: item }) }} style={{ borderRadius: 6, marginLeft: 10, marginTop: 5, flexDirection: "row", justifyContent: "center", alignItems: "center" }}> */}

              <Image
                style={{height: 19, width: 20, margin: 5}}
                source={require('../assets/images/car_shine_icon.png')}
              />

              <Text style={{color: ColorPath.black}}>{ls_Washingservise}</Text>
            </TouchableOpacity>
          </View>

          <View style={{flex: 1}}>
            <TouchableOpacity
              onPress={() => {
                navigation?.navigate('BookSpecialServiceScreen', {
                  vehicleInfo: item,
                });
              }}
              style={{
                borderRadius: 6,
                marginLeft: 7,
                marginTop: 5,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderLeftColor: '#959595',
                borderLeftWidth: 1,
              }}>
              <Image
                style={{height: 19, width: 20, margin: 5}}
                source={require('../assets/images/car_repair_icon.png')}
              />
              <Text style={{color: ColorPath.black}}>{ls_specialservice}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  const width = Dimensions.get('window').width;

  const carouselRef = useRef(null); // Create a ref for the Carousel component

  const entries = [
    {title: 'Slide 1'},
    {title: 'Slide 2'},
    {title: 'Slide 3'},
    // Add more entries as needed
  ];

  // const renderItem = ({ item }) => (
  //   // Your renderItem logic here
  //   // Example: <Text>{item.title}</Text>
  // );

  // const renderItem2 = ({ item }) => (
  //   <View style={styles.slide}>
  //     <Text>{item.title}</Text>
  //   </View>
  // );

  return (
    <View style={{flex: 1}}>
      <StatusBar translucent={true} backgroundColor="transparent" />

      {!loader && <HeaderOne nav={navigation} title={ls_home} />}
      <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
        <View style={styles.modalStyle}>
          <Image
            style={{height: 107, width: 107}}
            source={require('../assets/images/delete_md.png')}
          />

          <Text style={styles.modalText}>{ls_deleteTitle}? </Text>
          <Text style={styles.modalText2}>{ls_deleteMessage}</Text>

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
                  handleDeleteOkPress(false);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {loader ? (
        <LodingScreen />
      ) : (
        <FlatList
          data={vehicleList}
          renderItem={addedVehicleItemNew}
          keyExtractor={(item, index) => item?.vehicleId?.toString() || item?.id?.toString() || index.toString()}
          ListHeaderComponent={() => (
            <View>
              <Carousel
                layout={'default'}
                ref={carouselRef} // Pass the ref to the Carousel component
                data={sliderList}
                renderItem={renderItem}
                sliderWidth={width} // Assuming you have sliderWidth and itemWidth defined
                itemWidth={width}
                hasParallaxImages={true}
                autoplay={true} // Enable autoplay
                autoplayInterval={3000} // Set autoplay interval to 3 seconds (adjust as needed)
                loop={true}
                loopClonesPerSide={5}
                inactiveSlideOpacity={0.9}
              />

              {/* 
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            horizontal={true}
          /> */}

              {/* <Image style={{ height: 160, width: '94%', marginTop: 10, marginLeft: 10, marginRight: 10, borderRadius: 10 }} source={require('../assets/images/home_banner_img.png')}></Image> */}
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    fontSize: 17,
                    marginLeft: 13,
                    marginTop: 15,
                    color: ColorPath.black,
                    fontWeight: 600,
                  }}>
                  {ls_AddedVehicle2}
                </Text>
                <View style={{marginRight: 10}}>
                  {/* <Text style={{ fontSize: 16, marginLeft: 13, marginTop: 15, color: ColorPath.gray, fontWeight: 500 }}>{ls_ViewAll}</Text> */}
                  <View
                    style={{
                      padding: 0.2,
                      backgroundColor: ColorPath.gray,
                      marginLeft: 10,
                    }}></View>
                </View>
              </View>
            </View>
          )}
        />
      )}
      {!loader && (
        <FloatingAction
          onPressMain={() => {
            navigation.navigate('AddVehicle');
          }}
          showBackground={false}
          color="#0E2F5200"
          floatingIcon={require('../assets/images/floatbtn.png')}
          iconWidth={55}
          iconHeight={55}
          // buttonColor={{
          //   primary: "#FFA500", // Start color of gradient
          //   secondary: "#FF6347" // End color of gradient
          // }}
        />
      )}
    </View>
  );
};

export default GarrageScreen;

const styles = StyleSheet.create({
  // slide: {
  //   width: width * 0.7, // Set the width of each slide to 70% of screen width
  //   height: 200, // Set height of the slide as per your requirement
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   backgroundColor: '#ccc',
  //   borderRadius: 10,
  // },

  cardStyle: {
    height: s(300),
    width: '100',
    margin: s(20),
    borderRadius: s(10),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
  },

  spanishCardStyle: {
    // height: s(200),
    width: '95%',
    marginTop: s(10),
    marginLeft: s(10),
    marginRight: s(10),
    borderRadius: s(8),
    borderWidth: s(2),
    flexDirection: 'column',
    borderColor: ColorPath.lightblue_outline,
    backgroundColor: ColorPath.lightblue,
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
