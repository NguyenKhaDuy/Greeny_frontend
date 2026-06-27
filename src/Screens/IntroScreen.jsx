import React from "react";
import { View, StyleSheet, StatusBar, ImageBackground } from "react-native";
import AppIntroSlider from "react-native-app-intro-slider";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LogoSlide from "../Components/Intro/LogoSlide";
import ContentSlide from "../Components/Intro/ContentSlide";

import {
  NextButton,
  DoneButton,
  SkipButton,
} from "../Components/Intro/IntroButton";

import bg1 from "../../assets/bg1.jpg";
import bg2 from "../../assets/bg2.jpg";
import bg3 from "../../assets/bg3.jpg";


const bgPlants = {
  1: bg1,
  2: bg2,
  3: bg3,
};

const slides = [
  {
    key: "1",
    type: "logo",
    title: "Greeny",
    subtitle: "Bring Nature Into Your Home",
  },
  {
    key: "2",
    title: "Fresh Indoor Plants",
    text: "Hand-picked healthy plants that bring life and freshness.",
    image: "https://cdn-icons-png.flaticon.com/512/2917/2917995.png",
  },
  {
    key: "3",
    title: "Fast & Safe Delivery",
    text: "We carefully package your plants so they arrive fresh.",
    image: "https://cdn-icons-png.flaticon.com/512/2203/2203124.png",
  },
];


export default function IntroScreen({ navigation }) {
 const onDone = async () => {
   await AsyncStorage.setItem("hasSeenIntro", "true");
   navigation.reset({
     index: 0,
     routes: [{ name: "Login" }],
   });
 };

 const onSkip = async () => {
   await AsyncStorage.setItem("hasSeenIntro", "true");
   navigation.reset({
     index: 0,
     routes: [{ name: "Login" }],
   });
 };

  const renderItem = ({ item }) => {
    const bgImage = bgPlants[item.key];

    return (
      <ImageBackground source={bgImage} style={styles.container} blurRadius={3}>
        <View style={styles.overlay} />
        <StatusBar barStyle="light-content" />

        <View style={styles.wrapper}>
          {item.type === "logo" ? (
            <LogoSlide item={item} />
          ) : (
            <ContentSlide item={item} />
          )}
        </View>
      </ImageBackground>
    );
  };

  return (
    <AppIntroSlider
      data={slides}
      renderItem={renderItem}
      onDone={onDone}
      onSkip={onSkip}
      showSkipButton
      renderNextButton={NextButton}
      renderDoneButton={DoneButton}
      renderSkipButton={SkipButton}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
