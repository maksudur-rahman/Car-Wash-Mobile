import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Text, Image, Dimensions, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import marker from '../assets/images/address_icon.png';
import Geolocation from '@react-native-community/geolocation';

const { width, height } = Dimensions.get('window');
const latitudeDelta = 0.025;
const longitudeDelta = 0.025;
function MapTest() {
    const [region, setRegion] = useState({
        latitudeDelta,
        longitudeDelta,
        latitude: 25.1948475,
        longitude: 55.2682899
      });
    
      useEffect(() => {
        getLocationAsync();
      }, []);
    
      const getLocationAsync = () => {
        Geolocation.getCurrentPosition(
          position => {

            console.log(position.coords);
            const { latitude, longitude } = position.coords;
            setRegion(prevRegion => ({
              ...prevRegion,
              latitude,
              longitude
            }));
          },
          error => console.error('Error getting current location:', error),
          { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
        );
      };
    
      const getCurrentLocation = async () => {
        getLocationAsync();
      };
    
    return (
        <View style={styles.container}>
        <MapView
          style={styles.map}
          initialRegion={region}
          onRegionChangeComplete={setRegion}
        >
          <Marker coordinate={region} title="Your Location" />
        </MapView>
        <View style={styles.markerFixed}>
          <Image style={styles.marker} source={marker} />
        </View>
        <SafeAreaView style={styles.footer}>
          <Text style={styles.region}>{JSON.stringify(region, null, 2)}</Text>
        </SafeAreaView>
        <TouchableOpacity style={styles.locationButton} onPress={getCurrentLocation}>
          <Text style={styles.buttonText}>Get Current Location</Text>
        </TouchableOpacity>
      </View>
    )
}

export default MapTest

const styles = StyleSheet.create({
    container: {
        flex: 1
      },
      map: {
        flex: 1
      },
      markerFixed: {
        left: '50%',
        marginLeft: -24,
        marginTop: -48,
        position: 'absolute',
        top: '50%'
      },
      marker: {
        height: 48,
        width: 38
      },
      footer: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        bottom: 0,
        position: 'absolute',
        width: '100%'
      },
      region: {
        color: '#fff',
        lineHeight: 20,
        margin: 20
      }
});