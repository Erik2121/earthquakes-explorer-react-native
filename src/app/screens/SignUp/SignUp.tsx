import React, { useState } from "react";
import {
  SafeAreaView,
  KeyboardAvoidingView,
  View,
  TextInput,
  TouchableOpacity,
  Text,
} from "react-native";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { FIREBASE_AUTH } from "../../../Firebase";

import { styles } from "../../common/styles/style";
import { Logo } from "../../common/components/Logo";
import { showToastWithGravityAndOffset } from "../../common/utilities/functions";

export const SignUp = ({ navigation }: any) => {
  const auth = FIREBASE_AUTH;

  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = async () => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      showToastWithGravityAndOffset({ mess: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView>
      <KeyboardAvoidingView behavior="padding">
        <View style={styles.container}>
          <Logo />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            style={{
              marginBottom: 20,
              borderRadius: 10,
              borderWidth: 1.3,
              borderColor: "#004BA8",
              padding: 3,
              width: 300,
            }}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            style={{
              marginBottom: 20,
              borderRadius: 10,
              borderWidth: 1.3,
              borderColor: "#004BA8",
              padding: 3,
              width: 300,
            }}
          />
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm your password"
            secureTextEntry
            style={{
              marginBottom: 20,
              borderRadius: 10,
              borderWidth: 1.3,
              borderColor: "#004BA8",
              padding: 3,
              width: 300,
            }}
          />
          <TouchableOpacity
            onPress={() =>
              password === confirmPassword
                ? handleSignUp()
                : showToastWithGravityAndOffset({
                    mess: "Password does not match!",
                  })
            }
            disabled={loading}
          >
            <Text style={{ color: "#004BA8", marginBottom: 20 }}>Sign Up</Text>
          </TouchableOpacity>
          <Text style={{ color: "#004BA8" }}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={{ color: "#004BA8" }}>Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
