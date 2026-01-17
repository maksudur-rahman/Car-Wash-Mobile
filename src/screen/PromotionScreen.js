import { useEffect, useState } from "react";
import HeaderTwo from "../Component/HeaderTwo";
import ColorPath from "../assets/ColorPath";
import { getData, offer, offernew } from "../services/servicesm";
import { localizedStrings } from "../localization/Locale";
import { s } from "react-native-size-matters";

const { Vibration, View, ImageBackground, Image, Text, FlatList, StyleSheet } = require("react-native");

const PromotionScreen = ({ navigation }) => {

  const data = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 3' },
    { id: '5', title: 'Item 3' },
    { id: '6', title: 'Item 3' },
    // Add more items as needed
  ];


  const [UserOffer, setUserOffer] = useState([])

  console.log("UserOffer", UserOffer);
  useEffect(() => {

    getuserDate()
    return () => {

    }
  }, [])

  const {
    ls_bookService,
    ls_deleteTitle,
    ls_deleteMessage,
    ls_cancel,
    ls_moreoffer,
    ls_ok
  } = localizedStrings;


  const getuserDate = async () => {
    const response = await getData()


    const params = {
      userId: response?.userInfo?.userId
    };

    const responseapi = await offernew(params)
    //  viewVehicle



    if (responseapi?.success) {

      setUserOffer(responseapi?.offerInfo)
    }



  }


  // Render function for each item in the horizontal list
  const renderItem = ({ item }) => (

    <ImageBackground style={{ height: 168, width: '97%', marginLeft: 10, marginRight: 10, marginBottom: 15, resizeMode: 'cover', }} source={require('../assets/images/promotion_list_img.png')}>
      {/* borderColor: ColorPath.gray, borderWidth: 0.2, */}
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: ColorPath.dark_green, fontSize: 16, fontWeight: "700", marginTop: 5, fontFamily: 'Lato-Regular', lineHeight: s(18) }}>{item.promoCode}</Text>
        <Text style={{ color: ColorPath.darkblue, fontSize: 16, fontWeight: "600", marginTop: 5, width: '80%', textAlign: 'center' }}>{item.message}</Text>
        <Text style={{ color: ColorPath.gray, fontSize: 13, fontWeight: "400", width: '60%', textAlign: 'center', marginTop: 10 }}>Use Promotion Code</Text>
        <Text style={{ color: ColorPath.gray_lite, fontSize: 13, fontWeight: "500", marginTop: 18, width: '90%', textAlign: 'center' }}>- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - </Text>
        <Text style={{ color: ColorPath.gray, fontSize: 13, fontWeight: "500", width: '100%', textAlign: 'center', marginTop: 1 }}>{item.promoCode} - {item.description}</Text>

      </View>

    </ImageBackground>
  );
  const { ls_offers } = localizedStrings;

  return (

    <View style={{ flex: 1 }}>
      <HeaderTwo nav={navigation} title={ls_offers} bpress={true} />
      <View style={{ flex: 1, backgroundColor: ColorPath.white, paddingTop: 10 }}>



        {UserOffer?.length > 0 ? <FlatList
          data={UserOffer}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        // Set to true for horizontal scrolling
        /> :
          <View style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", height: "90%" }}>
            <Text>Not Found</Text>
          </View>
        }

      </View>
    </View>


  )

};


export default PromotionScreen




const styles = StyleSheet.create({

})