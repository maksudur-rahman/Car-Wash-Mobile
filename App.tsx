import React, {useEffect, useState} from 'react';
import {Appearance, LogBox, StatusBar, Text, View} from 'react-native';
import Routes from './src/navigation/route';
import FlashMessage from 'react-native-flash-message';
import {localizedStrings} from './src/localization/Locale';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Networking from './src/screen/Networking';
import NetInfo from '@react-native-community/netinfo';
import {ThemeProvider} from 'styled-components';
import {
  DefaultTheme,
  Provider as PaperProvider,
  Title,
} from 'react-native-paper';
// import { AppearanceProvider } from 'react-native-appearance';
LogBox.ignoreAllLogs();
const YourApp = () => {
  const loadLanguage = async () => {
    try {
      const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');

      console.log(selectedLanguage);

      if (selectedLanguage) {
        localizedStrings.setLanguage(selectedLanguage);
      } else {
        localizedStrings.setLanguage('es-HN');
        await AsyncStorage.setItem('selectedLanguage', 'es-HN');
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  };

  // Call loadLanguage during app startup to set the language

  useEffect(() => {
    loadLanguage();
    return () => {};
  }, []);

  const [isConnected, setIsConnected] = useState<boolean | null>(true);

  console.log('hendletoSubmit', isConnected);
  console.log(isConnected);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: any) => {
      setIsConnected(state.isConnected);
    });

    // Cleanup function
    return () => unsubscribe();
  }, []);

  const theme = {
    ...DefaultTheme,
    dark: false,
    roundness: 2,
    colors: {
      ...DefaultTheme.colors,
      primary: '#ffffff',
      accent: '#f1c40f',
    },
  };

  useEffect(() => {
    Appearance.setColorScheme('light');

    // Appearance.set({ colorScheme: 'light' })
  }, []);
  return (
    <PaperProvider theme={theme}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
        }}>
        {/* <AppearanceProvider> */}
        {/* <ThemeProvider theme={theme === 'dark' ? darkTheme : lightTheme}> */}
        <StatusBar translucent={true} backgroundColor="transparent" />
        {isConnected ? (
          <Routes />
        ) : (
          <Networking setIsConnected={setIsConnected} />
        )}
        {/* </ThemeProvider> */}
        {/* </AppearanceProvider> */}
      </View>
    </PaperProvider>
  );
};

export default YourApp;
