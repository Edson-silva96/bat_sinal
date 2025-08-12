import React from "react";
import { Image, StyleSheet } from "react-native";
const batlogo = require('./assets/logo_batmam.png')


export const MyImage = () => {
  return (
    <Image
      source={batlogo}
      style={styles.image}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
});
