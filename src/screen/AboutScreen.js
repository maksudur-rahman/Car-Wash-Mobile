import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderTwo from '../Component/HeaderTwo'
import { URL } from '../services/url'
import WebView from 'react-native-webview'

const AboutScreen = ({ navigation }) => {
 
  return (
    <View style={{ flex: 1 }} >
      <HeaderTwo nav={navigation} title={"About"} bpress={true} />
      <WebView source={{ uri: URL?.API_BASE_URL_WEB+'aboutus' }} style={{ flex: 1 }} />
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({})