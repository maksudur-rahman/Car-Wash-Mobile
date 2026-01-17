import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import HeaderFour from '../Component/HeaderFour'
// import { TouchableOpacity } from 'react-native-gesture-handler'
import LinearGradient from 'react-native-linear-gradient'
import ColorPath from '../assets/ColorPath'
import { s } from 'react-native-size-matters'
import NetInfo from '@react-native-community/netinfo';
const Networking = ({ setIsConnected }) => {

 
    const hendletoSubmit = () => {
        // setIsConnected()
        NetInfo.addEventListener((state) => {
            setIsConnected(state.isConnected);
        });
    }
    return (
        <View style={{ flex: 1 }}>
            <HeaderFour />

            <View style={{ flex: 1 }}>
                <Image style={{ height: "25%", width: "94%", marginTop: 10, marginLeft: 10, borderRadius: 10 }} source={require('../assets/images/network2.png')}></Image>

                <View >
                    <ImageBackground style={{ height: 230 }} source={require('../assets/images/network3.png')} >

                        <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", paddingHorizontal: 50, paddingTop: 80 }}>
                            <Text style={{ fontSize: 20, color: "#000" }}>No Connection</Text>
                            <Text style={{ textAlign: "center", fontSize: 16, }}>No internet connection found. check your
                                connection oe try again.</Text>
                        </View>



                    </ImageBackground>
                    <ImageBackground style={{ height: "75%", marginTop: "-20%" }} source={require('../assets/images/network4.png')} >

                        <View style={{ paddingHorizontal: 50, paddingTop: 50 }}>
                            <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, zIndex: 99999 }}


                                onPress={() => hendletoSubmit()}
                            // onPress={()=> nextClick()}
                            >

                                <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13, fontSize: s(15), fontFamily: 'Lato-Regular', lineHeight: s(24), }}>Try Again</Text>
                            </TouchableOpacity>
                        </View>




                    </ImageBackground>
                </View>

            </View>

        </View>
    )
}

export default Networking

const styles = StyleSheet.create({})