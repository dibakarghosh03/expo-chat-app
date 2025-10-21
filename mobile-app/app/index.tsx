import { colors } from "@/constants/theme";
import React from "react";
import { StatusBar, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

const SplashScreen = () => {
  // const router = useRouter();

  // useEffect(() => {
  //   setTimeout(() => {
  //     router.replace("/(auth)/welcome");
  //   }, 1500);
  // }, []);

  return (
    <View
      className={`flex items-center justify-center h-screen`}
      style={{ backgroundColor: colors.neutral900 }}
    >
      <StatusBar
        barStyle={"light-content"}
        backgroundColor={colors.neutral900}
      />
      <Animated.Image
        source={require("../assets/images/splashImage.png")}
        entering={FadeInDown.duration(700).springify()}
        resizeMode={"contain"}
        className={"h-[23%] aspect-square"}
      />
    </View>
  );
};

export default SplashScreen;
