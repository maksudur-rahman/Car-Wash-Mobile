import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {Image} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {getData, getNotificationCount} from '../services/servicesm';
const HeaderOne = ({title, nav}) => {
  const [loder, setloder] = useState(false);
  const [loader, setLoader] = useState(false);
  const [count, setcount] = useState(0);
  let buildNumber = DeviceInfo.getBuildNumber();
  let readableVersion = DeviceInfo.getReadableVersion();
  console.log('buildNumber-----', buildNumber);
  console.log('buildNumber-----', readableVersion);

  useEffect(() => {
    getUserDate();
    nav.addListener('focus', () => {
      getUserDate();
    });
    return () => {};
  }, []);
  const getUserDate = async () => {
    setLoader(true);
    const response = await getData();

    const params = {
      userId: response?.userInfo?.userId,
    };

    // const responseApi = await notificationList(params);
    const responseApic = await getNotificationCount(params);

    //  viewVehicle

    // console.log('responseApi', responseApi);
    console.log('responseApiresponseApic', responseApic);
    console.log('responseApiresponseApic', responseApic?.notificationCount);
    setLoader(false);
    setcount(responseApic?.notificationCount ?? 0);

    // if (responseApiSlider?.success) {
    //   setSliderList(responseApiSlider?.serviceCatInfo)
    // }
  };

  return (
    <LinearGradient
      // colors={['#143456', '#0E2F52']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      colors={['#0E2F52', '#143456A3']}
      locations={[0, 0.6]}
      style={styles.linearGradient}>
      <View
        style={{
          display: 'flex',
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <View style={styles.backArrow}>
          {/* <Text style={styles.headerText}>{readableVersion}</Text> */}
        </View>

        <View style={styles.mid}>
          <Text style={styles.headerText}>{title}</Text>
        </View>
        <TouchableOpacity
          style={styles.last}
          onPress={e => {
            nav.navigate('NotiFication');
          }}>
          {/* <Text style={styles.headerText}>
                        Home
                    </Text> */}
          <Image
            style={{height: 20, width: 20, alignItems: 'center', marginTop: 45}}
            source={require('../assets/images/Shape.png')}
          />

          {count > 0 && (
            <View
              style={{
                position: 'absolute',
                top: 30,
                right: 4,
                backgroundColor: '#FF0000', // Explicit red color for dark mode compatibility
                width: 20,
                height: 20,
                borderRadius: 50,
                //   padding:2,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                // Ensure visibility in dark mode
                opacity: 1,
              }}>
              <Text style={{color: '#FFFFFF', fontSize: 10, fontWeight: 'bold'}}>{count}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default HeaderOne;

const styles = StyleSheet.create({
  linearGradient: {
    height: 90,
  },
  headerText: {
    color: '#ffffff',
    marginTop: 45,
    fontWeight: '700',
    fontSize: 18,
  },
  backArrow: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  mid: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  last: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 10,
    position: 'relative',
  },
});

