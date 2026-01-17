import { FlatList, Image, StyleSheet, Text, TouchableHighlight, TouchableOpacity } from "react-native";
import { s } from "react-native-size-matters";
import ColorPath from "../assets/ColorPath";
import HeaderTwo from "../Component/HeaderTwo";
import { useEffect, useState } from "react";
import { getData, myOrders } from "../services/servicesm";
import { localizedStrings } from "../localization/Locale";
import LodingScreen from "./LodingScreen";

const { View } = require("react-native");

const MyOrdersScreen = ({ navigation }) => {

  const nextClick = () => {
    // navigation.navigate('BookServiceListScreen')
  }

  const [tabnav, settabnav] = useState("All")

  const [loder, setloder] = useState(false)
  const [OrderData, setOrderData] = useState([])
  const [OrderList, setOrderList] = useState([])

 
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
    // ls_payNow,
    ls_detailsoforder,
    ls_dateoforder,
    ls_agentlex,
    ls_totalservice,
    ls_amountpaid,
  } = localizedStrings;


  useEffect(() => {

    if (tabnav == "All") {
      setOrderList(OrderData)
    } else if (tabnav == "Completed") {
      const ongoingOrders = OrderData?.filter(
        order => order.serviceStatus === "Complete"
      );
      setOrderList(ongoingOrders)
    } else {
      const ongoingOrders = OrderData?.filter(
        order => order.serviceStatus === "Pending"
      );
      setOrderList(ongoingOrders)
    }




    return () => {

    }
  }, [OrderData, tabnav])


  const hendletoNav = (e) => {
    settabnav(e)
  }





  useEffect(() => {

    navigation.addListener('focus', () => {

      getuserDate()
    });



    return () => {

    }
  }, [])



  const getuserDate = async () => {
    setloder(true)


    const beforeApiCallTime = new Date().getTime();
 
    const response = await getData()
  


    const params = {
      userId: response?.userInfo?.userId
    };
 
    const responseApi = await myOrders(params)


    const afterApiCallTime = new Date().getTime();
   


    const timeDifferenceInSeconds = (afterApiCallTime - beforeApiCallTime) / 1000;
    
    //  viewVehicle
    setloder(false)
  

    if (responseApi?.success) {

      setOrderData(responseApi?.orderInfo)
    }



  }



  const data = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 3' },
    { id: '5', title: 'Item 3' },
    // Add more items as needed
  ];


  const handleToOrderDetails = (item) => {
    navigation.navigate('OrderDetailScreen', { orderDetail: item })
  }
  const { ls_all, ls_complete, ls_ongoing, ls_payNow, ls_last, ls_myOrders,ls_notFound,ls_current } = localizedStrings;
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.itemCardStyle} onPress={() => { handleToOrderDetails(item) }}>

      <View style={{ flexDirection: 'row' }}>

        {/* <Image style={{ width: '37%', height: s(97), borderRadius: 10, margin: 10 }} source={require('../assets/images/listcar_img.png')} /> */}
        <Image style={{ width: '37%', height: s(97), borderRadius: 10, margin: 10 }} source={{ uri: item.vehicleImage }} />

        <View>

          <Text style={{
            color: ColorPath.black, fontSize: 15.5, marginTop: 10, fontFamily: 'Lato-Regular', lineHeight: s(20)
          }}>{item?.vehicleBrand}</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>{item?.serviceDate} </Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>({item?.slot})</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>{ls_totalservice}: L{item?.pendingAmount}</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>{ls_paidAmount}: L{item?.paidAmount}</Text>
          <Text style={{ color: ColorPath.dark_green, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>{ls_pendingAmount}: L{item?.totalAmount}</Text>

        </View>
      </View>

      {/* <TouchableOpacity style={{ backgroundColor: ColorPath.darkblue, height: 40, borderRadius: 11, marginTop: -5 }}

        onPress={() => nextClick()}
      >

        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 10, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>{ls_payNow}</Text>
      </TouchableOpacity> */}



    </TouchableOpacity>

  );

  const renderItem2 = ({ item }) => (
    <View style={styles.itemCardStyle}>

      <View style={{ flexDirection: 'row' }}>

        <Image style={{ width: '37%', height: s(97), borderRadius: 10, margin: 10 }} source={require('../assets/images/listcar_img.png')} />

        <View>

          <Text style={{
            color: ColorPath.black, fontSize: 15.5, marginTop: 10, fontFamily: 'Lato-Regular', lineHeight: s(20)
          }}>Honda City</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>26-11-2023 (12:PM to 1:00PM)</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>Total to be Paid: L350</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(16) }}>Amount Paid: L0</Text>
          <Text style={{ color: ColorPath.dark_green, fontSize: 14, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>Outstading Amount: L350</Text>

        </View>
      </View>

      <TouchableOpacity style={{ backgroundColor: ColorPath.darkblue, height: 40, borderRadius: 11, marginTop: -5 }}

        onPress={() => nextClick()}
      >

        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 10, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>{ls_payNow}</Text>
      </TouchableOpacity>



    </View>

  );


  return (
    <View style={{ flex: 1 }}>
      {!loder && <HeaderTwo nav={navigation} title={ls_myOrders} bpress={false} />}


      {loder ? <LodingScreen /> :
        <View style={{ marginBottom: 150 }} >



          <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: "#95959520", paddingTop: 10 }}>

            <TouchableOpacity style={tabnav == "All" ? styles.activeTab : styles.inactiveTab} onPress={(e) => { hendletoNav("All") }}>

              <Text style={{ fontSize: 17, color: ColorPath.darkblue, marginLeft: 15, fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "700" }}>{ls_all}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={tabnav == "Current" ? styles.activeTab : styles.inactiveTab} onPress={(e) => { hendletoNav("Current") }}>

              <Text style={{ fontSize: 17, color: ColorPath.gray, fontFamily: 'Lato-Regular', lineHeight: s(18), lineHeight: s(18), fontWeight: "700" }}>{ls_current}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={tabnav == "Completed" ? styles.activeTab : styles.inactiveTab} onPress={(e) => { hendletoNav("Completed") }}>

              <Text style={{ fontSize: 17, color: ColorPath.gray, marginRight: 15, fontFamily: 'Lato-Regular', lineHeight: s(18), fontWeight: "700" }}>{ls_complete}</Text>
            </TouchableOpacity>

          </View>


          {/* 
        <View style={styles.container}>
          <View style={styles.coupon}>
            <View style={styles.leftHalfCircle} />
            <Text style={styles.couponText}>50% OFF</Text>
            <View style={styles.rightHalfCircle} />
          </View>
        </View> */}
          {
            OrderList?.length > 0 ?
              <FlatList
                data={OrderList}
                renderItem={renderItem}
                keyExtractor={(item, index) => item?.orderId?.toString() || item?.id?.toString() || index.toString()}
              />

              :
              <View style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", height: "80%" }}>
                <Text>{ls_notFound}</Text>
              </View>}


        </View>
      }



    </View>

  );

};

export default MyOrdersScreen;

const styles = StyleSheet.create({

  itemCardStyle: {
    height: s(130),
    width: '100',
    marginHorizontal: s(13),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
    marginBottom:5,
    marginTop:5
    
  },
  activeTab: {

    flex: 1,
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: "#959595",
    alignItems: "center"
  },
  inactiveTab: {
    flex: 1,
    alignItems: "center",
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: "#95959520",
    alignItems: "center"
  }
})