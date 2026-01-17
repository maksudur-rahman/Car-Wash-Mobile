import React, { useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View, Text, ViewBase } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ColorPath from '../assets/ColorPath';
import { color } from 'react-native-elements/dist/helpers';
import RBSheet from 'react-native-raw-bottom-sheet';
import { Image } from 'react-native-elements';
import HeaderTwo from '../Component/HeaderTwo';


export default function MapScreen({ navigation }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
 
  const [marker, setMarker] = useState(null);
  const [activeMarker, setActiveMarker] = useState(null);
  const [location, setlocation] = useState(null)
  const [resenesentLaction, setResenesentLaction] = useState([])
 
  const refRBSheet = useRef();
 

  const handleLocationSelect = (data, details) => {
    setSelectedLocation(details.geometry.location);
  
    setActiveMarker('search');
    // Set active marker from the search bar
    setlocation({
      lat: details.geometry.location.lat,
      lng: details.geometry.location.lng,
    });
  };

  const handleMapPress = (event) => {
    const { coordinate } = event.nativeEvent;
 
    setMarker(coordinate);
    setActiveMarker('map');
    setlocation({
      lat: coordinate.latitude,
      lng: coordinate.longitude,
    });
  };

  const handleNavigateHome = async () => {
    setResenesentLaction((item) => [...item, selectedLocation])
    if (location) {
      navigation.navigate('LocationSeeting', {
        latitude: location.lat,
        longitude: location.lng,
      });
    }
  };


  return (
  
  <View style={{ backgroundColor: ColorPath.white }}>
 <HeaderTwo nav={navigation}  title={"Select Map"}  bpress={true}/>
    <View style={{ height: '65%' }}>
      <View style={{ flex: 1 }}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1, backgroundColor: 'transparent', }}>
          {/*    <GooglePlacesAutocomplete
          placeholder="Search for a location"
          minLength={2}
          autoFocus={false}
          returnKeyType={'search'}
          listViewDisplayed="auto"
          fetchDetails={true}
          renderDescription={(row) => row.description}
          onPress={handleLocationSelect}
          getDefaultValue={() => ''}
          enablePoweredByContainer={false}
          GooglePlacesDetailsQuery={{
            fields: ['geometry'],
          }}
          query={{
            key: 'AIzaSyCHELg2qBdqUhe7iVJ5BXucgzgeByZaHjM',  //  AIzaSyDttOtnnoXMiMRXstU7hfBh2eymTg2tCUA
            language: 'en',
            types: '(cities)',
          }}
          styles={{
            textInputContainer: {
              width: '100%',
            },
            description: {
              fontWeight: 'bold',
              color: 'red',
            },
            predefinedPlacesDescription: {
              color: '#1faadb',
            },
          }}
        /> */}
        </View>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          region={{
            latitude: selectedLocation ? selectedLocation.lat : 27.239004201297067,
            longitude: selectedLocation ? selectedLocation.lng : 75.90775564312935,
            latitudeDelta: 0.1,
            longitudeDelta: 0.1,
          }}
          onPress={handleMapPress}
        >
          {activeMarker === 'search' && selectedLocation && (
            <Marker
              coordinate={{
                latitude: selectedLocation.lat,
                longitude: selectedLocation.lng,

              }}
              title="Selected Location"
              pinColor="pink"
            />
          )}
          {activeMarker === 'map' && marker && (
            <Marker
              coordinate={{
                latitude: marker.latitude,
                longitude: marker.longitude,
              }}
              title="Selected Location"
              pinColor="pink"
            />
          )}
        </MapView>
        {location && (

          <View style={{ position: 'absolute', bottom: 16, alignSelf: 'center' }}>
            {/*         <TouchableOpacity
         onPress={ () => refRBSheet.current.open()} 
         style={{backgroundColor:'skyblue',padding:8,borderRadius:6}}
        >
          <Text style={{color:'black'}}>Save Location</Text>
        </TouchableOpacity> */}
          </View>
        )}

        <RBSheet
          ref={refRBSheet}
          closeOnDragDown={true}
          closeOnPressMask={true}
          customStyles={{
            wrapper: {
              backgroundColor: 'transparent',
            },
            draggableIcon: {
              backgroundColor: '#000',
            },
          }}>
          <View style={{ padding: 10 }}>
            <Text>Hello </Text>
          </View>
        </RBSheet>

      </View>
    </View>

    <View style={{ height: '30%', backgroundColor: ColorPath.white, marginTop: -10, borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>

      <View style={{ flexDirection: 'row', margin: 10 }}>

        <View style={{ width: '15%', alignContent: 'center', justifyContent: 'center', alignItems: 'center' }}>
          <Image style={{ width: 45, height: 45 }} source={require('../assets/images/address_icon.png')} />
        </View>
        <View style={{ width: '80%', marginLeft: 5 }}>
        {/* <View style={{ _width: '80%',get width() {
            return this._width;
          },
set width(value) {
            this._width = value;
          },
 marginLeft: 5 }}></View> */}
          <Text style={{ color: ColorPath.darkblue, fontSize: 15, fontWeight: "600" }}>Durban</Text>
          <Text style={{ color: ColorPath.gray, fontSize: 14 }}>La Maisonnette Dintevilloise, Champagne - Ardenne, 28 Grande Rue, France</Text>
        </View>

      </View>

      <TouchableOpacity style={{ margin: 5, backgroundColor: ColorPath.darkblue, height: 50, marginLeft: 20, marginRight: 20, borderRadius: 10, marginTop: 20 }}

        onPress={() => handleNavigateHome()}
      >

        <Text style={{ color: ColorPath.white, fontWeight: 500, textAlign: 'center', marginTop: 13 }}>Continue</Text></TouchableOpacity>


    </View>

  </View>

  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
