import AsyncStorage from "@react-native-async-storage/async-storage";
import { showToastWithGravityAndOffset } from "./functions";

export const storeData = async (value: any, key: string) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    showToastWithGravityAndOffset({ mess: e as string });
  }
};
export const getData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value !== null ? JSON.parse(value) : null;
  } catch (e) {
    showToastWithGravityAndOffset({ mess: e as string });
  }
};

export const clearStorage = async () => {
  await AsyncStorage.clear();
};
