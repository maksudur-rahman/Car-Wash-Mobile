import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import ColorPath from "../assets/ColorPath";
import { Image } from "react-native-elements";
import { color } from "react-native-elements/dist/helpers";
import { useCallback, useEffect, useState } from "react";
import { Rating } from "@kolking/react-native-rating";
import { getData, reviews } from "../services/servicesm";
import { showMessage } from "react-native-flash-message";
import { localizedStrings } from "../localization/Locale";
import { TextInput } from "react-native";
import LoadingScreen3 from "./loadingScreen3";

const RatingScreen = ({ navigation, route }) => {
    const { orderDetail } = route?.params
    const hendletoback = () => {
        navigation.goBack()
    }
    const [rating, setRating] = useState(0);
    const [liveRating, setLiveRating] = useState(0);
    const [comment, setComment] = useState("");


 


    useEffect(() => {
        if (orderDetail?.review) {
            setRating(orderDetail?.review?.average)
            setComment(orderDetail?.review?.description)
        } else {

        }

        return () => {

        }
    }, [orderDetail])


    const handleChange = useCallback(
        (value) => {

           
            setRating(value);
            // setRating(Math.round((rating + value) * 5) / 10);
            setLiveRating(0);
        },
        [rating],
    );
    const {
        ls_userName,
        ls_pin,
        ls_rememberMe,
        ls_login,
        ls_newHere,
        ls_signUp,
        ls_forgotPin,
        ls_comments,
        ls_rateThisService,
        ls_submitReview,
        ls_tellOthersHowIsYourExperienceWithUs,
        ls_Rating
    } = localizedStrings;


    const handleSubmitReview = async () => {




        if (rating === 0) {
            // Alert.alert("", "Please select some rating", [{ text: "OK" }]);
            showMessage({
                message: "Please select some rating",
                type: "danger",
            });
            return;
        }
        const response = await getData()



        const params = {
            userId: response?.userInfo?.userId,
            serviceId: orderDetail?.orderId,
            ratingValue: rating,
            description: comment,

        };




        // bookService


     
        try {
            const responseApiReviews = await reviews(params)
            const { success, message } = responseApiReviews;


            if (success) {
                // navigation.goBack()
                navigation.navigate('Orders')
                showMessage({
                    message: message,
                    type: "success",
                });

            } else {
                showMessage({
                    message: message,
                    type: "danger",
                });
            }
        } catch (error) {
            console.error(error)
            showMessage({
                message: "An error occurred while submitting the review.",
                type: "danger",
            })
        }
    }


    return (<View style={{ flex: 1, flexDirection: 'column', backgroundColor: "#fff" }}>

        {/* <LoadingScreen3/> */}
        <LinearGradient
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            // colors={['#0E2F52', '#143456A3']}
            colors={['#0E2F52', '#143456A3']}
            style={{ height: '30%', position: "relative" }}
        >
            <View style={{ display: "flex", flexDirection: "row" }}>
                <View style={styles.backarrow}>
                    {<TouchableOpacity onPress={() => { hendletoback() }}>
                        <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/arrow.png')} />
                    </TouchableOpacity>}
                </View>

                <View style={styles.mid}>
                    <Text style={styles.headerText}>
                        {ls_Rating}
                    </Text>
                </View>
                <View style={styles.last}>
                    {/* <Text style={styles.headerText}>
        Home
    </Text> */}
                    {/* <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/Shape.png')} /> */}
                </View>


            </View>

            {/* <Image style={{ height: 130, width: "100%", marginRight: 5, marginTop: 70 }} source={require('../assets/images/stars.png')} /> */}

        </LinearGradient>


        <View style={{ height: '75%', width: '100%', borderTopLeftRadius: 15, borderTopRightRadius: 15, borderColor: ColorPath.app_color, backgroundColor: ColorPath.white, marginTop: -15 }}>

            <View style={{ alignSelf: 'center', borderColor: ColorPath.white, borderWidth: 6, borderRadius: 50, marginTop: -26, backgroundColor: ColorPath.white }}>

                <View style={{ flexDirection: 'row', padding: 7, borderColor: ColorPath.darkblue, borderWidth: 1, borderRadius: 50 }}>
                    <TouchableOpacity onPress={() => { setRating(1) }}>

                        <Image style={{ height: rating == 1 ? 30 : 25, width: rating == 1 ? 30 : 25, marginRight: 5 }} source={require('../assets/images/emoji_1.png')} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setRating(2) }}>

                        <Image style={{ height: rating == 2 ? 30 : 25, width: rating == 2 ? 30 : 25, marginRight: 5 }} source={require('../assets/images/emoji_2.png')} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setRating(3) }}>
                        <Image style={{ height: rating == 3 ? 30 : 25, width: rating == 3 ? 30 : 25, marginRight: 5 }} source={require('../assets/images/emoji_3.png')} />

                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setRating(4) }}>
                        <Image style={{ height: rating == 4 ? 30 : 25, width: rating == 4 ? 30 : 25, marginRight: 5 }} source={require('../assets/images/emoji_4.png')} />

                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setRating(5) }}>

                        <Image style={{ height: rating == 5 ? 30 : 25, width: rating == 5 ? 30 : 25 }} source={require('../assets/images/emoji_5.png')} />
                    </TouchableOpacity>

                </View>



            </View>


            {/* 
            <Rating
                size={40}
                variant="emoji"
                rating={rating}
                style={styles.rating}
                onMove={setLiveRating}
                onChange={handleChange}
            />


            <Text style={styles.text}>Rated {liveRating || rating} out of 5</Text> */}




            <Text style={{ width: '100%', textAlign: 'center', color: ColorPath.darkblue, fontSize: 17, fontWeight: "600", marginTop: 60 }}>{ls_rateThisService}</Text>
            <Text style={{ width: '100%', textAlign: 'center', color: ColorPath.gray, fontSize: 14, marginTop: 2 }}>{ls_tellOthersHowIsYourExperienceWithUs}</Text>
            <View style={styles.commentContainer}>
                <TextInput
                    style={styles.commentInput}
                    placeholder={ls_comments}
                    placeholderTextColor={"#9E9E9E"}
                    multiline={true}
                    numberOfLines={4}
                    value={comment}
                    onChangeText={(text) => { setComment(text) }}
                />
            </View>
            <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 50 }}

                onPress={() => { handleSubmitReview() }}
            >

                <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13, }}>{ls_submitReview}</Text></TouchableOpacity>


        </View>



    </View>);

};

export default RatingScreen;


const styles = StyleSheet.create({
    linearGradient: {
        height: 90
    },
    headerText: {
        color: "#ffffff",
        marginTop: 45,
        fontWeight: "700",
        fontSize: 18


    },
    backarrow: {
        display: "flex", flex: 1, justifyContent: "center",
        paddingLeft: 10
    },
    mid: {
        display: "flex", flex: 1, justifyContent: "center", alignItems: "center",
    },
    last: {
        display: "flex", flex: 1, justifyContent: "center", alignItems: "flex-end",
        paddingRight: 10
    },
    rating: {
        marginVertical: 10,
        tintColor: 'blue'
    },
    commentContainer: {
        marginBottom: 1,
        paddingHorizontal: 8,
        backgroundColor: "#fff",
        borderColor: "#000",
        borderWidth: 2,
        marginHorizontal: 25,
        marginTop: 20

    },
    commentInput: {
        color: "#000",
        fontSize: 13
    },

})