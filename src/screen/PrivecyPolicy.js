import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import HeaderTwo from '../Component/HeaderTwo'
import WebView from 'react-native-webview'
import { URL } from '../services/url'

const PrivecyPolicy = ({ navigation }) => {

    const [Privacy, setPrivacy] = useState("")

    const getPrivecy = async () => {
        try {

            const response = await fatch("/privecy",
                {
                    method: "GET"
                }
            )
            const data = await response.json()

            setPrivacy(data.data)



        }
        catch (error) {
            console.log(error)

        }

    }

    /**
     * Function to create a privacy policy
     * It sends a POST request to the server with the privacy policy data
     * If the request is successful, it clears the privacy policy state
     * @returns {Promise<void>} - A promise that resolves when the request is complete
     */
    const createPrivecy = async () => {
        try {
            // Send a POST request to the server with the privacy policy data
            const response = await fetch("/privecy", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    data: Privacy
                })
            });
            // Parse the response data as JSON
            const data = await response.json();

            // Check if the request was successful
            if (data.status === "success") {
                // Clear the privacy policy state
                setPrivacy("");
            }

        }
        catch (error) {
            // Log any errors that occur during the request
            console.log(error);
        }
    }
    const updatePrivecy = async () => {
        try {

            const response = await fetch("/privecy",
                {
                    method: "PUT",
                    body: JSON.stringify({
                        data: Privacy
                    }),
                    headers: {
                        "Content-Type": "application/json",
                    }
                }
            )
            const data = await response.json()

            if (data.status === "success") {
                setPrivacy("");
            }

        }
        catch (error) {
            console.log(error)

        }

    }
 
console.log(URL?.API_BASE_URL_WEB+'privacypolicy');
    return (
        <View style={{ flex: 1 }} >
            <HeaderTwo nav={navigation} title={"Privacy Policy"} bpress={true} />
            <WebView source={{ uri: URL?.API_BASE_URL_WEB+'privacypolicy' }} style={{ flex: 1 }} />
        </View>
    )
}

export default PrivecyPolicy

const styles = StyleSheet.create({})