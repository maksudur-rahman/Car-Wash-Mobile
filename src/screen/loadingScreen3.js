 

import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ActivityIndicator } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { s } from 'react-native-size-matters'

const LoadingScreen3= () => {
    const { width, height } = Dimensions.get('window');
 
    return (
        <View style={{ height: height ,backgroundColor:"rgba(255, 255, 255, 0.5)"}}>
            <View
               
                style={{ justifyContent: 'center', alignItems: 'center', height: height ,backgroundColor:"rgba(255, 255, 255, 0.5)"}}
            >
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        </View>
    )
}

export default LoadingScreen3

const styles = StyleSheet.create({})