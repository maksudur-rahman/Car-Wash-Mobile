import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderTwo from '../Component/HeaderTwo'
import { WebView } from 'react-native-webview';
import { URL } from '../services/url';
const TremCondition = ({ navigation }) => {
  return (
    <View style={{ flex: 1 }} >
      <HeaderTwo nav={navigation} title={"Terms And Condition"} bpress={true} />
       
      <WebView source={{ uri: URL?.API_BASE_URL_WEB+'/termsandconditions' }} style={{ flex: 1 }} />
    </View>
  )
}

export default TremCondition

const styles = StyleSheet.create({})