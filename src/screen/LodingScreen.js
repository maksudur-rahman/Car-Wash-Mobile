import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {ActivityIndicator} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {s} from 'react-native-size-matters';

const LodingScreen = () => {
  const {width, height} = Dimensions.get('window');

  return (
    <View style={{height: height, zIndex: 9999999}}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        colors={['#0E2F52', '#143456A3']}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          height: height,
        }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </LinearGradient>
    </View>
  );
};

export default LodingScreen;

const styles = StyleSheet.create({});
