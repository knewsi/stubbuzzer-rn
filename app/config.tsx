import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getSettings, saveSettings } from '../src/settings';

export default function Config() {
  const router = useRouter();
  const existing = getSettings();
  const [name, setName] = useState(existing.name);
  const [code, setCode] = useState(existing.code);

  function onSave() {
    saveSettings({ name, code });
    router.push('/');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Entry Code</Text>
      <TextInput value={code} onChangeText={setCode} style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={onSave} accessibilityRole="button">
        <Text style={styles.buttonText}>Save & Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#222',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  button: {
    marginTop: 8,
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
