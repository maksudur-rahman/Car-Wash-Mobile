// In App.js in a new project

import * as React from 'react';
import {View, Text, useColorScheme} from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  useNavigation,
} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screen/SplashScreen';
import TourScreen from '../screen/TourScreen';
import SelectLanguageScreen from '../screen/SelectLanguageScreen';
import LoginScreen from '../screen/LoginScreen';
import SignUpScreen from '../screen/SignUpScreen';
import ForgetYourPinScreen from '../screen/ForgetYourPinScreen';
import OTPVerifyScreen from '../screen/OTPVerifyScreen';
import ResendPinScreen from '../screen/ResendPinScreen';
import ProfileScreen from '../screen/ProfileScreen';
import EditProfileScreen from '../screen/EditProfileScreen';
import MyOrdersScreen from '../screen/MyOrdersScreen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import PromotionScreen from '../screen/PromotionScreen';
import {Icon} from 'react-native-elements';
import {Image} from 'react-native';
import GarrageScreen from '../screen/GarrageScreen';
import BookServiceScreen from '../screen/BookServiceScreen';
import RatingScreen from '../screen/RatingScreen';
import ConfirmOrderScreen from '../screen/ConfirmOrderScreen';
import Tour2Screen from '../screen/Tour2Screen';
import Tour3Screen from '../screen/Tour3Screen';
import MapScreen from '../screen/MapScreen';
import OrderDetailScreen from '../screen/OrderDetailScreen';
import BookServiceListScreen from '../screen/BookServiceListScreen';
import SearchScreen from '../screen/SearchScreen';
import PromotionScreen2 from '../screen/PromotionScreen2';
import FlashMessage from 'react-native-flash-message';
import NotiFication from '../screen/NotiFication';
import AddVehicle from '../screen/AddVehicle';
import BookServiceListScreen2 from '../screen/BookserviceListScreen2';
import IntroScreen from '../screen/IntroScreen';
import BookSpecialServiceScreen from '../screen/BookSpecialServiceScreen';
import MapTest from '../screen/MapTest';
import Setting from '../screen/Setting';
import AboutScreen from '../screen/AboutScreen';
import PrivecyPolicy from '../screen/PrivecyPolicy';
import TremCondition from '../screen/TremCondition';
import {localizedStrings} from '../localization/Locale';
/* import SinInScreen from '../screen/SinInScreen';
import LoginScreen from '../screen/LoginScreen';
import SplashScreen from '../screen/SplashScreen';
import OtpScreen from '../screen/OtpScreen';
import AppIntro from '../screen/AppIntro';
import ProfileSetUp from '../screen/ProfileSetUp'; */

const HomeStack = createNativeStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={{headerShown: false}}>
      <HomeStack.Screen name="Garrage" component={GarrageScreen} />
      {/* <HomeStack.Screen name="Details" component={BookServiceListScreen} /> */}
      <HomeStack.Screen name="NotiFication" component={NotiFication} />
      <HomeStack.Screen name="AddVehicle" component={AddVehicle} />
      <HomeStack.Screen name="RatingScreen" component={RatingScreen} />
      <HomeStack.Screen
        name="BookServiceListScreen"
        component={BookServiceListScreen}
      />
      <HomeStack.Screen
        name="BookServiceListScreen2"
        component={BookServiceListScreen2}
      />
      <HomeStack.Screen
        name="BookSpecialServiceScreen"
        component={BookSpecialServiceScreen}
      />
      <HomeStack.Screen
        name="BookServiceScreen"
        component={BookServiceScreen}
      />
      <HomeStack.Screen
        name="ConfirmOrderScreen"
        component={ConfirmOrderScreen}
      />
      <HomeStack.Screen
        name="OrderDetailScreen"
        component={OrderDetailScreen}
      />
      <HomeStack.Screen name="SearchScreen" component={SearchScreen} />
      <HomeStack.Screen name="MapScreen" component={MapScreen} />
      <HomeStack.Screen name="PromotionScreen2" component={PromotionScreen2} />
      <HomeStack.Screen name="MapTest" component={MapTest} />
    </HomeStack.Navigator>
  );
}
const OrderStack = createNativeStackNavigator();

function OrderStackScreen() {
  return (
    <OrderStack.Navigator screenOptions={{headerShown: false}}>
      <OrderStack.Screen name="MyOrders" component={MyOrdersScreen} />
      <OrderStack.Screen
        name="BookServiceListScreen"
        component={BookServiceListScreen}
      />
      <OrderStack.Screen
        name="BookServiceScreen"
        component={BookServiceScreen}
      />
      <OrderStack.Screen
        name="ConfirmOrderScreen"
        component={ConfirmOrderScreen}
      />
      <OrderStack.Screen
        name="OrderDetailScreen"
        component={OrderDetailScreen}
      />
      <OrderStack.Screen name="SearchScreen" component={SearchScreen} />
      <OrderStack.Screen name="MapScreen" component={MapScreen} />
      <OrderStack.Screen name="RatingScreen" component={RatingScreen} />
    </OrderStack.Navigator>
  );
}
const ProfileStack = createNativeStackNavigator();

function ProfileStackScreen() {
  return (
    <ProfileStack.Navigator screenOptions={{headerShown: false}}>
      <ProfileStack.Screen name="Settings" component={Setting} />
      <ProfileStack.Screen name="Profile" component={ProfileScreen} />
      <ProfileStack.Screen
        name="EditProfileScreen"
        component={EditProfileScreen}
      />
      <ProfileStack.Screen name="About" component={AboutScreen} />
      <ProfileStack.Screen name="PrivecyPolicy" component={PrivecyPolicy} />
      <ProfileStack.Screen name="TremCondition" component={TremCondition} />
      {/* <ProfileStack.Screen name="BookServiceScreen" component={BookServiceScreen} />
      <ProfileStack.Screen name="ConfirmOrderScreen" component={ConfirmOrderScreen} />
      <ProfileStack.Screen name="OrderDetailScreen" component={OrderDetailScreen} />
      <ProfileStack.Screen name="SearchScreen" component={SearchScreen} />
      <ProfileStack.Screen name="MapScreen" component={MapScreen} /> */}
    </ProfileStack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

function MyTabs() {
  const {ls_Setting, ls_Offers, ls_Garage, ls_Orders} = localizedStrings;
  return (
    <Tab.Navigator screenOptions={{headerShown: false}}>
      <Tab.Screen
        name={ls_Garage}
        component={HomeStackScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <Image
              style={{height: 18, width: 22, alignItems: 'center'}}
              source={
                focused
                  ? require('../assets/images/Home.png')
                  : require('../assets/images/home_icon.png')
              }
            />
          ),

          headerShown: false,
          unmountOnBlur: true,
        }}
      />
      <Tab.Screen
        name={ls_Orders}
        component={OrderStackScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <Image
              style={{height: 18, width: 22, alignItems: 'center'}}
              source={
                focused
                  ? require('../assets/images/Vector.png')
                  : require('../assets/images/car_icon.png')
              }
            />
          ),
          headerShown: false,
          unmountOnBlur: true,
        }}
      />
      <Tab.Screen
        name={ls_Offers}
        component={PromotionScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <Image
              style={{height: 18, width: 22, alignItems: 'center'}}
              source={
                focused
                  ? require('../assets/images/Bag.png')
                  : require('../assets/images/bag_icon.png')
              }
            />
          ),
          headerShown: false,
          unmountOnBlur: true,
        }}
      />
      <Tab.Screen
        name={ls_Setting}
        component={ProfileStackScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <Image
              style={{height: 18, width: 22, alignItems: 'center'}}
              source={
                focused
                  ? require('../assets/images/Profile.png')
                  : require('../assets/images/user_icon1.png')
              }
            />
          ),
          headerShown: false,
          unmountOnBlur: true,
        }}
      />
    </Tab.Navigator>
  );
}

const Stack = createNativeStackNavigator();

function LoginRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="IntroScreen" component={IntroScreen} />
      <Stack.Screen name="TourScreen" component={IntroScreen} />
      <Stack.Screen name="Tour2Screen" component={Tour2Screen} />
      <Stack.Screen name="Tour3Screen" component={Tour3Screen} />
      <Stack.Screen
        name="SelectLanguageScreen"
        component={SelectLanguageScreen}
      />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
      <Stack.Screen
        name="ForgetYourPinScreen"
        component={ForgetYourPinScreen}
      />
      <Stack.Screen name="OTPVerifyScreen" component={OTPVerifyScreen} />
      <Stack.Screen name="ResendPinScreen" component={ResendPinScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
      <Stack.Screen name="MyOrdersScreen" component={MyOrdersScreen} />
      <Stack.Screen name="ConfirmOrderScreen" component={ConfirmOrderScreen} />
      <Stack.Screen name="RatingScreen" component={RatingScreen} />
      <Stack.Screen name="BookServiceScreen" component={BookServiceScreen} />
      <Stack.Screen name="MapScreen" component={MapScreen} />
      <Stack.Screen name="OrderDetailScreen" component={OrderDetailScreen} />
      <Stack.Screen
        name="BookServiceListScreen"
        component={BookServiceListScreen}
      />
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
      {/*   <Stack.Screen name="LoginScreen" component={LoginScreen} />
                <Stack.Screen name="SplashScreen" component={SplashScreen} />
                <Stack.Screen name="OtpScreen" component={OtpScreen} />
                <Stack.Screen name="AppIntro" component={AppIntro} />
                <Stack.Screen name="ProfileSetUp" component={ProfileSetUp} /> */}
    </Stack.Navigator>
  );
}
const Stack2 = createNativeStackNavigator();

function LoginRoutes2() {
  return (
    <Stack2.Navigator
      initialRouteName="SelectLanguageScreen"
      screenOptions={{headerShown: false}}>
      <Stack2.Screen
        name="SelectLanguageScreen"
        component={SelectLanguageScreen}
      />
      <Stack2.Screen name="LoginScreen" component={LoginScreen} />
      <Stack2.Screen name="SplashScreen" component={SplashScreen} />
      <Stack2.Screen name="TourScreen" component={TourScreen} />
      <Stack2.Screen name="Tour2Screen" component={Tour2Screen} />
      <Stack2.Screen name="Tour3Screen" component={Tour3Screen} />
      <Stack2.Screen name="SignUpScreen" component={SignUpScreen} />
      <Stack2.Screen
        name="ForgetYourPinScreen"
        component={ForgetYourPinScreen}
      />
      <Stack2.Screen name="OTPVerifyScreen" component={OTPVerifyScreen} />
      <Stack2.Screen name="ResendPinScreen" component={ResendPinScreen} />
      <Stack2.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack2.Screen name="EditProfileScreen" component={EditProfileScreen} />
      <Stack2.Screen name="MyOrdersScreen" component={MyOrdersScreen} />
      <Stack2.Screen name="ConfirmOrderScreen" component={ConfirmOrderScreen} />
      <Stack2.Screen name="RatingScreen" component={RatingScreen} />
      <Stack2.Screen name="BookServiceScreen" component={BookServiceScreen} />
      <Stack2.Screen name="MapScreen" component={MapScreen} />
      <Stack2.Screen name="OrderDetailScreen" component={OrderDetailScreen} />
      <Stack2.Screen
        name="BookServiceListScreen"
        component={BookServiceListScreen}
      />
      <Stack2.Screen name="SearchScreen" component={SearchScreen} />
      {/*   <Stack2.Screen name="LoginScreen" component={LoginScreen} />
                <Stack2.Screen name="SplashScreen" component={SplashScreen} />
                <Stack2.Screen name="OtpScreen" component={OtpScreen} />
                <Stack2.Screen name="AppIntro" component={AppIntro} />
                <Stack2.Screen name="ProfileSetUp" component={ProfileSetUp} /> */}
    </Stack2.Navigator>
  );
}

const AuthStack = createNativeStackNavigator();
function AuthSplash() {
  return (
    <AuthStack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{headerShown: false}}>
      <AuthStack.Screen name="SplashScreen" component={SplashScreen} />
      {/* <AuthStack.Screen name="TourScreen" component={TourScreen} />
      <AuthStack.Screen name="Tour2Screen" component={Tour2Screen} />
      <AuthStack.Screen name="Tour3Screen" component={Tour3Screen} />
      <AuthStack.Screen name="SelectLanguageScreen" component={SelectLanguageScreen} />
      <AuthStack.Screen name="LoginScreen" component={LoginScreen} />
      <AuthStack.Screen name="SignUpScreen" component={SignUpScreen} />
      <AuthStack.Screen name="ForgetYourPinScreen" component={ForgetYourPinScreen} />
      <AuthStack.Screen name="OTPVerifyScreen" component={OTPVerifyScreen} />
      <AuthStack.Screen name="ResendPinScreen" component={ResendPinScreen} />
      <AuthStack.Screen name="ProfileScreen" component={ProfileScreen} />
      <AuthStack.Screen name="EditProfileScreen" component={EditProfileScreen} />
      <AuthStack.Screen name="MyOrdersScreen" component={MyOrdersScreen} />
      <AuthStack.Screen name="ConfirmOrderScreen" component={ConfirmOrderScreen} />
      <AuthStack.Screen name="RatingScreen" component={RatingScreen} />
      <AuthStack.Screen name="BookServiceScreen" component={BookServiceScreen} />
      <AuthStack.Screen name="MapScreen" component={MapScreen} />
      <AuthStack.Screen name="OrderDetailScreen" component={OrderDetailScreen} />
      <AuthStack.Screen name="BookServiceListScreen" component={BookServiceListScreen} />
      <AuthStack.Screen name="SearchScreen" component={SearchScreen} /> */}
      {/*   <AuthStack.Screen name="LoginScreen" component={LoginScreen} />
                <AuthStack.Screen name="SplashScreen" component={SplashScreen} />
                <AuthStack.Screen name="OtpScreen" component={OtpScreen} />
                <AuthStack.Screen name="AppIntro" component={AppIntro} />
                <AuthStack.Screen name="ProfileSetUp" component={ProfileSetUp} /> */}
    </AuthStack.Navigator>
  );
}

//  const AuthSplash = () => {
//     console.log('auth');
//     return (
//       <Stack.Navigator headerMode="none">
//         <Stack.Screen name="SplashScreen" component={SplashScreen} />

//       </Stack.Navigator>
//     );
//   };
// const colorScheme = useColorScheme();
const Routes = () => {
  return (
    <NavigationContainer
    // theme={  DefaultTheme}
    >
      {/* ref={ref => NavigationService.setTopLevelNavigator(ref)}> */}
      <Stack.Navigator
        initialRouteName="loginroute"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          transitionSpec: {
            open: {
              animation: 'timing',
              config: {duration: 500},
            },
            close: {
              animation: 'timing',
              config: {duration: 500},
            },
          },
          cardStyleInterpolator: ({current: {progress}}) => ({
            cardStyle: {
              opacity: progress,
            },
          }),
        }}>
        {/* <Stack.Screen
        name="SplashScreencheck"
        component={AuthSplash}
        options={{ headerShown: false }}
      /> */}
        <Stack.Screen
          name="loginroute"
          component={LoginRoutes}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="MyTabs"
          component={MyTabs}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="LogOut"
          component={LoginRoutes2}
          options={{headerShown: false}}
        />

        {/*   <Stack.Screen
          name="Authtask"
          component={Authtask}
          options={{ headerShown: false }}
        />
   */}
      </Stack.Navigator>
      <FlashMessage
        position="bottom"
        floating={true}
        style={{
          zIndex: 99999999999999, // Flash Message ko top pr rakhne ke liye
          elevation: 100000000000, // Android ke liye elevation badhaye
        }}
      />
    </NavigationContainer>
  );
};

export default Routes;
