import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  TouchableOpacity,
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";

import { FIREBASE_AUTH } from "../../../Firebase";

import { styles } from "../../common/styles/style";
import { Logo } from "../../common/components/Logo";
import { showToastWithGravityAndOffset } from "../../common/utilities/functions";

export const Login = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const auth = FIREBASE_AUTH;

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      showToastWithGravityAndOffset({ mess: "Error logging in" });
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
          {loading ? (
            <ActivityIndicator />
          ) : (
            <View
              style={{
                gap: 10,
                display: "flex",
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View style={{ maxWidth: 200 }}>
                <TouchableOpacity onPress={handleLogin}>
                  <Text style={{ color: "#004BA8" }}>Login</Text>
                </TouchableOpacity>
              </View>
              <View style={{ maxWidth: 200 }}>
                <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                  <Text style={{ color: "#004BA8" }}>Create Account</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
