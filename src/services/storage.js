import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

export const setLocalData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.error('AsyncStorage Error: setting data', e);
  }
};

export const getLocalData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('AsyncStorage Error: getting data', e);
    return null;
  }
};

export const setSecureData = async (key, value) => {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (e) {
    console.error('SecureStore Error: setting data', e);
  }
};

export const getSecureData = async (key) => {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (e) {
    console.error('SecureStore Error: getting data', e);
    return null;
  }
};
