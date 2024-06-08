import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Login } from "./src/app/screens/Login";
import { Home } from "./src/app/screens/Home";
import { useEffect, useState } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { FIREBASE_AUTH } from "./src/Firebase";
import { SignUp } from "./src/app/screens/SignUp";
import { EarthquakeDetails } from "./src/app/screens/EarthquakeDetails";
import { Settings } from "./src/app/screens/Settings";
import { MyReports } from "./src/app/screens/MyReports";
import { MyReportsDetails } from "./src/app/screens/MyReportsDetails";
import { ReportEarthquake } from "./src/app/screens/ReportEarthquake";
import { Account } from "./src/app/screens/MyAccount";

const Stack = createNativeStackNavigator();

const InsideStack = createNativeStackNavigator();

const InsideLayout = () => {
  return (
    <InsideStack.Navigator>
      <InsideStack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="EarthquakeDetails"
        component={EarthquakeDetails}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="Settings"
        component={Settings}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="MyReports"
        component={MyReports}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="MyReportsDetails"
        component={MyReportsDetails}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="ReportEarthquake"
        component={ReportEarthquake}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="Account"
        component={Account}
        options={{ headerShown: false }}
      />
    </InsideStack.Navigator>
  );
};
export default function App() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    onAuthStateChanged(FIREBASE_AUTH, (user) => {
      setUser(user);
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {!user ? (
          <>
            <Stack.Screen
              name="Login"
              component={Login}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignUp"
              component={SignUp}
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Inside"
            component={InsideLayout}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
