import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Image } from 'react-native'
import DeviceInfo from 'react-native-device-info';
const HeaderTwo = ({ title, nav, bpress }) => {
    let buildNumber = DeviceInfo.getBuildNumber();
    let readableVersion = DeviceInfo.getReadableVersion()
    console.log("buildNumber-----",buildNumber);
    console.log("buildNumber-----",readableVersion);
    const hendletoback = () => {
        nav.goBack()
    }
    return (

        <LinearGradient
            // colors={['#143456', '#0E2F52']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            colors={['#0E2F52', '#143456A3']}
            locations={[0, 0.6]}
            style={styles.linearGradient}
        >
            <View style={{ display: "flex", flex: 1, justifyContent: "center", alignItems: "center", flexDirection: "row" }}>

                <View style={styles.backArrow}>

                    {bpress && <TouchableOpacity onPress={() => { hendletoback() }}>
                        <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/arrow.png')} />
                    </TouchableOpacity>}



                </View>

                <View style={styles.mid}>
                    <Text style={styles.headerText}>
                        {title}
                    </Text>
                </View>
                <View style={styles.last}>
                    {/* <Text style={styles.headerText}>
                        {readableVersion}
                    </Text> */}
                    {/* <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/Shape.png')} /> */}
                </View>


            </View>
        </LinearGradient>

    )
}

export default HeaderTwo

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
    backArrow: {
        display: "flex", flex: 1, justifyContent: "center",
        paddingLeft: 10
    },
    mid: {
        display: "flex", flex: 2, justifyContent: "center", alignItems: "center",
    },
    last: {
        display: "flex", flex: 1, justifyContent: "center", alignItems: "flex-end",
        paddingRight: 10
    }


})