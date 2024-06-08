import { useState } from "react";
import { View, Text, Image, TouchableOpacity, TextInput } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import {
  getAuth,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";

import { styles } from "../../common/styles/style";
import { showToastWithGravityAndOffset } from "../../common/utilities/functions";

export const Account = ({ navigation }: any) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");

  const auth = getAuth();
  const user = auth.currentUser;

  const changePassword = async (
    email: string | null,
    currentPassword: string,
    newPassword: string
  ) => {
    if (user) {
      const credential =
        email !== null && EmailAuthProvider.credential(email, currentPassword);

      try {
        credential && (await reauthenticateWithCredential(user, credential));
        await updatePassword(user, newPassword);
        showToastWithGravityAndOffset({
          mess: "Password updated successfully",
        });
        setConfirmPassword("");
        setCurrentPassword("");
        setNewPassword("");
      } catch (error) {
        showToastWithGravityAndOffset({ mess: "Error updating password" });
      }
    } else {
      showToastWithGravityAndOffset({ mess: "No user is signed in" });
    }
  };

  const validatePassword = (
    newPassword: string,
    confirmNewPassword: string
  ) => {
    if (newPassword !== confirmNewPassword) {
      showToastWithGravityAndOffset({
        mess: "New password and confirmed password do not match",
      });
      return false;
    }

    if (newPassword.length < 6) {
      showToastWithGravityAndOffset({
        mess: "Password should have at least 6 characters",
      });

      return false;
    }

    return true;
  };

  return (
    <SafeAreaView style={styles.insideContainer}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 115,
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Image
            source={require("../../assets/backButton.png")}
            style={{ width: 30, height: 30 }}
          />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 20, color: "#004BA8" }}>Account</Text>
        </View>
      </View>
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 30,
        }}
      >
        <Text style={{ fontSize: 20 }}>Hi</Text>
        <Text style={{ color: "#004BA8", fontSize: 16, fontWeight: "bold" }}>
          {user?.email}
        </Text>
      </View>
      <View style={{ display: "flex", gap: 10, marginTop: 30 }}>
        <View>
          <Text>Last login at:</Text>
          <Text style={{ color: "#004BA8" }}>
            {user?.metadata.lastSignInTime}
          </Text>
        </View>
        <View>
          <Text>Created at:</Text>
          <Text style={{ color: "#004BA8" }}>
            {user?.metadata.creationTime}
          </Text>
        </View>
      </View>
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 30,
          gap: 10,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Change password
        </Text>
        <TextInput
          style={{
            height: 40,
            width: 300,
            borderColor: "gray",
            borderWidth: 1,
          }}
          secureTextEntry={true}
          placeholder="Current password"
          onChangeText={setCurrentPassword}
          value={currentPassword}
        />
        <TextInput
          style={{
            height: 40,
            width: 300,
            borderColor: "gray",
            borderWidth: 1,
          }}
          secureTextEntry={true}
          placeholder="New password"
          onChangeText={setNewPassword}
          value={newPassword}
        />
        <TextInput
          style={{
            height: 40,
            width: 300,
            borderColor: "gray",
            borderWidth: 1,
          }}
          secureTextEntry={true}
          placeholder="Confirm password"
          onChangeText={setConfirmPassword}
          value={confirmPassword}
        />
        <TouchableOpacity
          onPress={() => {
            validatePassword(newPassword, confirmPassword) &&
              user?.email &&
              changePassword(user?.email, currentPassword, newPassword);
          }}
          style={{
            backgroundColor: "#004BA8",
            padding: 10,
            borderRadius: 5,
            width: 150,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 15 }}>Change password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
