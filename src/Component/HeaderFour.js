import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Image } from 'react-native'

const HeaderFour = ({ title, nav, bpress }) => {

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
                        <Image style={{ height: 22, width: 22, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/Back.png')} />
                    </TouchableOpacity>}



                </View>

                <View style={styles.mid}>
                    <Text style={styles.headerText}>
                        {title}
                    </Text>
                </View>
                <View style={styles.last}>
                    {/* <Text style={styles.headerText}>
                        Home
                    </Text> */}
                    {/* <Image style={{ height: 20, width: 20, alignItems: 'center', marginTop: 45, }} source={require('../assets/images/Shape.png')} /> */}
                </View>


            </View>
        </LinearGradient>

    )
}

export default HeaderFour

const styles = StyleSheet.create({
    linearGradient: {
        height: 90
    },
    headerText: {
        color: "#000000",
        marginTop: 45,
        fontWeight: "700",
        fontSize: 18


    },
    backArrow: {
        display: "flex", flex: 1, justifyContent: "center",
        paddingLeft: 10
    },
    mid: {
        display: "flex", flex: 1, justifyContent: "center", alignItems: "center",
    },
    last: {
        display: "flex", flex: 1, justifyContent: "center", alignItems: "flex-end",
        paddingRight: 10
    }


})