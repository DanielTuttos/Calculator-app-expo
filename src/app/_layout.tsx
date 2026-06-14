import { globalStyles } from "@/styles/global-styles";
import { SpaceMono_400Regular, useFonts } from "@expo-google-fonts/space-mono";
import { NavigationBar } from "expo-navigation-bar";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Platform, View } from "react-native";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const isAndroid = Platform.OS === "android";
if (isAndroid) {
  NavigationBar.setHidden(true);
  // NavigationBar.setStyle("light");
}

const RootLayout = () => {
  const [loaded, error] = useFonts({
    SpaceMono: SpaceMono_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <View style={globalStyles.background}>
      <Slot />
      <StatusBar style="light" />
    </View>
  );
};

export default RootLayout;
