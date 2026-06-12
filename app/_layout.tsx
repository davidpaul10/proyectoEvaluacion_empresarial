import "../global.css";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import RootLayoutNav from "./rootLayoutNav";

export default function RootLayout() {
  return (
    <>
      <RootLayoutNav />
      <StatusBar style="auto" />
    </>
  );
}