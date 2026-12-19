import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.logo}>BOGA</Text>
      <Text style={styles.subtitle}>Connect without limits</Text>
      <TextInput
        placeholder="Enter your phone number"
        placeholderTextColor="#8492A6"
        keyboardType="phone-pad"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
      <Text style={styles.note}>Messaging made simple.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25
  },
  logo: {
    color: '#35B8FF',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 5
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 45
  },
  input: {
    width: '100%',
    backgroundColor: '#14243A',
    color: '#FFFFFF',
    padding: 17,
    borderRadius: 12,
    marginBottom: 18
  },
  button: {
    width: '100%',
    backgroundColor: '#087DCE',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold'
  },
  note: {
    color: '#8492A6',
    marginTop: 35
  }
});
