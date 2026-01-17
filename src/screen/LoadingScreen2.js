 

import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ActivityIndicator } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { s } from 'react-native-size-matters'

const LoadingScreen2 = () => {
    const { width, height } = Dimensions.get('window');
    
    return (
        <View style={{ height: height }}>
            <LinearGradient
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                colors={['#ffffff', '#ffffff']}
                style={{ justifyContent: 'center', alignItems: 'center', height: height }}
            >
                <ActivityIndicator size="large" color="#0000ff" />
            </LinearGradient>
        </View>
    )
}

export default LoadingScreen2

const styles = StyleSheet.create({})