import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {CollapsedItem} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import ColorPath from '../assets/ColorPath';
import LinearGradient from 'react-native-linear-gradient';
import {localizedStrings} from '../localization/Locale';

const OrderDetailScreen = ({navigation, route}) => {
  const {orderDetail} = route?.params;

  const {
    orderId,
    vehicleImage,
    vehicleBrand,
    vehicleModel,
    serviceStatus,
    services,
    bookingDate,
    serviceDate,
    slot,
    ls_paid,
    ls_paymentHistory,
    washer,
    totalAmount,
    couponCode,
    couponDiscountPercent,
    couponDiscountAmount,
    paidAmount,
    pendingAmount,
    paymentMethod,
    transactionId,
    // paymentHistory
  } = orderDetail;
  const ratingClick = () => {
    navigation.navigate('RatingScreen', {orderDetail});
  };

  console.log(orderDetail);

  const paymentHistory = orderDetail?.paymentHistory
    ? orderDetail?.paymentHistory
    : [];

  const {
    ls_orderDetail,
    ls_orderId,
    ls_status,
    ls_services,
    ls_bookingDate,
    ls_serviceDate,
    ls_slot,
    ls_washer,
    ls_totalAmount,
    ls_appliedCoupon,
    ls_payableAmount,
    ls_paidAmount,
    ls_pendingAmount,
    ls_paymentMethod,
    ls_transactionId,
    ls_payNow,
    ls_detailsoforder,
    ls_dateoforder,
    ls_agentlex,
    ls_totalservice,
    ls_amountpaid,
  } = localizedStrings;

  return (
    <ScrollView>
      <View style={{backgroundColor: ColorPath.white}}>
        {/* <ImageBackground style={{ height: 230 }} source={ require('../assets/images/listcar_img.png')} > */}
        <ImageBackground style={{height: 230}} source={{uri: vehicleImage}}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={['#00000090', '#00000050']}
            style={{justifyContent: 'center', alignItems: 'center'}}>
            {/* <Text style={{ color: 'white', fontSize: 20, marginTop: 60, marginBottom: 10 }}>My Account</Text> */}

            <View
              style={{flexDirection: 'row', marginTop: 8, marginBottom: 25}}>
              <View style={{flex: 1}}>
                <TouchableOpacity
                  onPress={() => {
                    //  navigation.navigate('Garrage')
                    navigation.goBack();
                  }}>
                  <Image
                    style={{
                      height: 22,
                      width: 22,
                      alignItems: 'center',
                      marginTop: 45,
                      marginLeft: 10,
                    }}
                    source={require('../assets/images/arrow.png')}
                  />
                </TouchableOpacity>
              </View>
              <View style={{flex: 2}}>
                <Text
                  style={{
                    color: ColorPath.white,
                    textAlign: 'center',
                    fontWeight: '500',
                    fontSize: 16,
                    marginTop: 40,
                  }}>
                  {ls_detailsoforder}
                </Text>
              </View>
              <View style={{flex: 1}}></View>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View
          style={{
            flexDirection: 'row',
            marginLeft: 12,
            marginTop: 15,
            marginBottom: 5,
          }}>
          <View style={{width: '80%'}}>
            <Text style={{fontSize: 15, color: ColorPath.black}}>
              {vehicleBrand + ' ' + vehicleModel}
            </Text>
            {/* <Text style={{ fontSize: 13, color: ColorPath.gray }}>Washing and Waxing Interior Cleaning, Steam Sterilized (Req. Electricity) </Text> */}
          </View>

          <View style={{width: '13%'}}>
            {serviceStatus === 'Complete' && (
              <TouchableOpacity
                onPress={() => ratingClick()}
                style={{
                  flexDirection: 'row',
                  backgroundColor: ColorPath.gray_lite,
                  padding: 2,
                  borderRadius: 5,
                }}>
                <Image
                  style={{height: 14, width: 14}}
                  source={require('../assets/images/star_img.png')}
                />
                {/* <TouchableOpacity   onPress={() => ratingClick()}> */}

                <Text
                  style={{
                    color: ColorPath.black,
                    marginLeft: 3,
                    fontSize: 13,
                    paddingLeft: 10,
                  }}>
                  {orderDetail?.review == null
                    ? 0
                    : orderDetail?.review?.average}
                </Text>
                {/* </TouchableOpacity> */}
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View
          style={{padding: 0.2, backgroundColor: ColorPath.blue, marginTop: 10}}
        />

        <View
          style={{
            justifyContent: 'space-between',
            flexDirection: 'row',
            margin: 15,
          }}>
          <View style={{flexDirection: 'row'}}>
            <Text style={{color: ColorPath.black}}>{ls_orderId}: </Text>
            <Text style={{color: ColorPath.black}}>{orderId}</Text>
          </View>

          <View style={{flexDirection: 'row'}}>
            <Text style={{color: ColorPath.black}}>{ls_status}: </Text>
            {/* <Text style={{ color: ColorPath.dark_green }}>Complete</Text> */}
            <Text style={{color: ColorPath.dark_green}}>{serviceStatus}</Text>
          </View>
        </View>

        <View style={{padding: 0.2, backgroundColor: ColorPath.blue}} />

        <View style={{flexDirection: 'row', margin: 10}}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_services}:
          </Text>
          {/* <Text style={{ color: ColorPath.darkblue, width: '40%' }}>Services:</Text> */}
          {/* <Text style={{ color: ColorPath.gray, width: '60%' }}>Premium and Sterilized COMBO (let’s care of ourselves)</Text> */}
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            {services.join(', ')}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_bookingDate}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            {bookingDate}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_serviceDate}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            {serviceDate}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_slot}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>{slot}</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_agentlex}:
          </Text>
          {/* <Text style={{ color: ColorPath.gray, width: '60%' }}>Luis Daniel Ortega</Text> */}
          <Text style={{color: ColorPath.gray, width: '60%'}}>{washer}</Text>
        </View>

        <View
          style={{
            padding: 2,
            backgroundColor: ColorPath.lightblue_outline,
            marginTop: 10,
            marginBottom: 10,
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_totalservice}:
          </Text>
          {/* <Text style={{ color: ColorPath.darkblue, width: '40%' }}>{ls_totalAmount}:</Text> */}
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            L{totalAmount}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_paidAmount}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            L{paidAmount}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_pendingAmount}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            L{pendingAmount}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
          }}>
          <Text style={{color: ColorPath.darkblue, width: '40%'}}>
            {ls_paymentMethod}:
          </Text>
          <Text style={{color: ColorPath.gray, width: '60%'}}>
            {paymentMethod}
          </Text>
        </View>
        <View
          style={{
            padding: 2,
            backgroundColor: ColorPath.lightblue_outline,
            marginTop: 10,
            marginBottom: 10,
          }}
        />

        <View style={{margin: 10}}>
          <Text style={{color: ColorPath.black}}>{ls_paymentHistory}:</Text>
          {paymentHistory &&
            paymentHistory?.map((data, i) => {
              return (
                <Text key={i} style={{color: ColorPath.gray, marginTop: 20}}>
                  {ls_paid} L{data?.amount} in {data?.mode} on {data?.date}
                </Text>
              );
            })}
        </View>

        <View
          style={{
            padding: 0.2,
            backgroundColor: ColorPath.lightblue_outline,
            marginTop: 10,
            marginBottom: 10,
          }}
        />
      </View>
    </ScrollView>
  );
};

export default OrderDetailScreen;
