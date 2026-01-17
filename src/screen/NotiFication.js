import {StyleSheet, Text, View, Image, TouchableHighlight} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderTwo from '../Component/HeaderTwo';
import Swipeable from 'react-native-swipeable';
import {FlatList} from 'react-native';
import {
  getData,
  getNotificationCount,
  notificationDelete,
  notificationList,
} from '../services/servicesm';
import {showMessage} from 'react-native-flash-message';
import {localizedStrings} from '../localization/Locale';

const NotiFication = ({navigation}) => {
  const [loder, setloder] = useState(false);
  const [loader, setLoader] = useState(false);
  const [notificationListdata, setnotificationListdata] = useState([]);
  const [sliderList, setSliderList] = useState([]);
  // const leftContent = <Text>Pull to activate</Text>;

  console.log(notificationListdata);
  const hendleTodelete = async item => {
    console.log(item);

    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
      id: item,
    };

    const responseApi = await notificationDelete(params);
    console.log('responseApi', responseApi);
    const {success, message} = responseApi;

    if (success) {
      setloder(false);
      showMessage({
        message: message,
        type: 'success',
      });
      getUserDate();
    } else {
      setloder(false);
      showMessage({
        message: message,
        type: 'danger',
      });
    }
  };
  const rightButtons = Id => [
    <TouchableHighlight
      onPress={() => {
        hendleTodelete(Id);
      }}
      style={styles.swipeBtn}>
      <Image
        style={{height: 45, width: 45, margin: 5}}
        source={require('../assets/images/icon-trash.png')}
      />
    </TouchableHighlight>,
  ];

  useEffect(() => {
    navigation.addListener('focus', () => {
      getUserDate();
    });
    return () => {};
  }, []);

  console.log(notificationListdata);

  const getUserDate = async () => {
    setLoader(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    const responseApi = await notificationList(params);
    // const responseApic = await getNotificationCount(params);

    //  viewVehicle

    console.log('responseApi', responseApi);
    // console.log('responseApiresponseApic', responseApic);
    setLoader(false);
    setnotificationListdata(responseApi?.notificationInfo);

    // if (responseApiSlider?.success) {
    //   setSliderList(responseApiSlider?.serviceCatInfo)
    // }
  };

  // notificationList
  const renderItem = ({item}) => {
    return (
      <Swipeable rightButtons={rightButtons(item?.id)}>
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: '#ffffff',
            padding: 10,
            borderBottomColor: '#9DCDFF',
            borderBottomWidth: 1,
            minHeight: 100,
          }}>
          <View style={{flex: 1}}>
            {/* <Text>555</Text> */}
            <Image
              style={styles?.userImage}
              source={require('../assets/images/dummyuser.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text style={styles.title}>{item?.title}</Text>
            <Text style={styles.dis}>{item?.message}</Text>
            <Text style={styles.dis}>{item?.created}</Text>
          </View>
        </View>
      </Swipeable>
    );
  };
  const {ls_Notification} = localizedStrings;

  const entries = [
    {title: 'Slide 1', id: 1},
    {title: 'Slide 2', id: 2},
    {title: 'Slide 3', id: 3},
  ];
  return (
    <View style={styles.container}>
      <HeaderTwo nav={navigation} title={ls_Notification} bpress={true} />
      {/* <Text>NotiFication</Text> */}
      {/* {renderItem()} */}
      <FlatList
        data={notificationListdata}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default NotiFication;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  dis: {
    fontSize: 14,
    // fontWeight: "700"
  },
  userImage: {
    height: 60,
    width: 60,
    margin: 5,
    borderWidth: 3,
    borderColor: '#06273D',
    borderRadius: 5,
  },
  swipeBtn: {
    backgroundColor: '#06273D',
    minHeight: 100,
    height: '100%',
    flexDirection: 'row',
    // justifyContent:"center",
    alignItems: 'center',
  },
});
