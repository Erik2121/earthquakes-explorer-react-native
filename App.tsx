import { useEffect, useState } from "react";

import { User, onAuthStateChanged } from "firebase/auth";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { FIREBASE_AUTH } from "./src/Firebase";
import { Home } from "./src/app/screens/Home/Home";
import { Login } from "./src/app/screens/LogIn/Login";
import { SignUp } from "./src/app/screens/SignUp/SignUp";
import { Account } from "./src/app/screens/Account/MyAccount";
import { Settings } from "./src/app/screens/Settings/Settings";

import { ReportEarthquake } from "./src/app/screens/UserReports/ReportEarthquake";
import { EarthquakeDetails } from "./src/app/screens/Home/components/EarthquakeDetails";
import { Reports } from "./src/app/screens/UserReports/Reports";
import { ReportsDetails } from "./src/app/screens/UserReports/components/ReportsDetails";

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
        component={Reports}
        options={{ headerShown: false }}
      />
      <InsideStack.Screen
        name="MyReportsDetails"
        component={ReportsDetails}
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
