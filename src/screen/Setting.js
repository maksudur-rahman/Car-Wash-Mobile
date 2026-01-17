import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import HeaderTwo from '../Component/HeaderTwo';
import {s} from 'react-native-size-matters';
import ColorPath from '../assets/ColorPath';
import {Image} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {StackActions} from '@react-navigation/native';
import {deleteuser, getData} from '../services/servicesm';
import Modal from 'react-native-modal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {showMessage} from 'react-native-flash-message';
import {localizedStrings} from '../localization/Locale';
const Setting = ({navigation}) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const {
    ls_Delete,
    ls_Trems,
    ls_privecyPolicy,
    ls_About,
    ls_Setting,
    ls_profile,
  } = localizedStrings;

  const hendletoDeleteAccount = async () => {
    try {
      const response = await getData();

      const params = {
        userid: response?.userInfo?.userId,
      };
      const responseUser = await deleteuser(params);
      console.log(responseUser);

      if (responseUser?.success) {
        showMessage({
          message: response?.message,
          type: 'success',
        });
        // navigation.goBack()
        AsyncStorage.clear();
        setModalVisible(false);
        // props.navigation.navigate('logOutScreen');
        navigation.dispatch(StackActions.replace('LogOut'));
      }
    } catch (error) {}
  };
  return (
    <View style={{flex: 1}}>
      <HeaderTwo nav={navigation} title={ls_Setting} bpress={false} />

      <Modal isVisible={isModalVisible} backdropColor="#D9D9D9">
        <View style={styles.modalStyle}>
          <Image
            style={{height: 107, width: 107}}
            source={require('../assets/images/delete_md.png')}
          />

          <Text style={styles.modalText}>Delete? </Text>
          <Text style={styles.modalText2}>
            Are you sure you want to delete your account?
          </Text>

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1}}>
              <TouchableOpacity
                style={styles.buttonContainerModal1}
                onPress={() => {
                  setModalVisible(false);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal1}>Cancel</Text>
              </TouchableOpacity>
            </View>
            <View style={{flex: 1}}>
              <TouchableOpacity
                style={styles.buttonContainerModal}
                onPress={() => {
                  hendletoDeleteAccount(false);
                  // props.navigation.navigate('Premium');
                  // navigation.navigate('OrderDetailScreen')
                }}>
                <Text style={styles.buttonTextModal}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <TouchableOpacity
        style={styles.itemCardStyle2}
        onPress={() => {
          navigation.navigate('Profile');
        }}>
        {/* style={{ justifyContent: 'center', alignItems: 'center', }} */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <Image
              style={{width: 20, height: 20, margin: 10}}
              source={require('../assets/images/Profile.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text
              style={{
                color: ColorPath.gray,
                fontSize: 16,
                fontFamily: 'Lato-Regular',
                lineHeight: s(16),
              }}>
              {ls_profile}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemCardStyle}
        onPress={() => {
          navigation.navigate('About');
        }}>
        {/* style={{ justifyContent: 'center', alignItems: 'center', }} */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <Image
              style={{width: 20, height: 20, margin: 10}}
              source={require('../assets/images/information-button.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text
              style={{
                color: ColorPath.gray,
                fontSize: 16,
                fontFamily: 'Lato-Regular',
                lineHeight: s(16),
              }}>
              {ls_About}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemCardStyle}
        onPress={() => {
          navigation.navigate('PrivecyPolicy');
        }}>
        {/* style={{ justifyContent: 'center', alignItems: 'center', }} */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <Image
              style={{width: 20, height: 20, margin: 10}}
              source={require('../assets/images/privacy-policy.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text
              style={{
                color: ColorPath.gray,
                fontSize: 16,
                fontFamily: 'Lato-Regular',
                lineHeight: s(16),
              }}>
              {ls_privecyPolicy}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemCardStyle}
        onPress={() => {
          navigation.navigate('TremCondition');
        }}>
        {/* style={{ justifyContent: 'center', alignItems: 'center', }} */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <Image
              style={{width: 20, height: 20, margin: 10}}
              source={require('../assets/images/terms-and-conditions.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text
              style={{
                color: ColorPath.gray,
                fontSize: 16,
                fontFamily: 'Lato-Regular',
                lineHeight: s(16),
              }}>
              {ls_Trems}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemCardStyle}
        onPress={() => {
          setModalVisible(true);
        }}>
        {/* style={{ justifyContent: 'center', alignItems: 'center', }} */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <Image
              style={{width: 20, height: 20, margin: 10}}
              source={require('../assets/images/deleteuser.png')}
            />
          </View>
          <View style={{flex: 4}}>
            <Text
              style={{
                color: ColorPath.gray,
                fontSize: 16,
                fontFamily: 'Lato-Regular',
                lineHeight: s(16),
              }}>
              {ls_Delete}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  itemCardStyle: {
    height: s(50),
    width: '100',
    marginHorizontal: s(13),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
    marginBottom: 5,
    marginTop: 5,

    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  itemCardStyle2: {
    height: s(50),
    width: '100',
    marginHorizontal: s(13),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: ColorPath.blue,
    backgroundColor: ColorPath.white,
    flexDirection: 'column',
    marginBottom: 5,
    marginTop: 5,
    marginTop: s(15),

    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },

  modalStyle: {
    // flex: 1,
    backgroundColor: '#FFFFFF',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: 20,
    // padding: 20,

    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  modalText: {
    fontSize: 23,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 20,
  },
  modalText2: {
    fontSize: 15,
    color: '#959595',
    textAlign: 'center',
    marginBottom: 15,
  },

  buttonTextModal: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonTextModal1: {
    color: '#0E2F52',
    fontWeight: 'bold',
    fontSize: 18,
  },

  buttonContainerModal: {
    // flexDirection: 'row',
    backgroundColor: '#0E2F52',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    // alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,

    shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: {width: 1, height: 1},
    margin: 'auto',
    marginLeft: 7,
  },
  buttonContainerModal1: {
    // flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    // alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,

    shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: {width: 1, height: 1},
    borderWidth: 1,
    borderColor: '#0E2F52',
    margin: 'auto',
    marginLeft: 7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonText1: {
    color: '#0E2F52',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
