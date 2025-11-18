import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import PrincessDayTribute from './PrincessDayTribute'; // Adjust the path if your file is in a different directory

export default function App() {
  return (
    // SafeAreaView helps to ensure your content isn't obscured by
    // device-specific elements like the notch or status bar.
    <SafeAreaView style={styles.container}>
      {/* StatusBar for controlling the appearance of the device's status bar */}
      <StatusBar barStyle="light-content" backgroundColor="#fbcfe8" /> 
      
      {/* Render your PrincessDayTribute component */}
      <PrincessDayTribute />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // The background color from PrincessDayTribute will cover this,
    // but it's good practice to have a base.
    backgroundColor: '#fbcfe8', 
  },
});