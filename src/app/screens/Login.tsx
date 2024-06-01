import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { FIREBASE_AUTH } from "../../Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/style";
import { Logo } from "../../common/Logo";

export const Login = ({ navigation }: any) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const auth = FIREBASE_AUTH;

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  //   const handleSignUp = async () => {
  //     setLoading(true);
  //     try {
  //       await createUserWithEmailAndPassword(auth, email, password);
  //     } catch (error: any) {
  //       alert(error.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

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
