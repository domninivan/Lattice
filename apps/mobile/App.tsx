import type { JSX } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { name as coreName } from '@lattice/client-core';

export default function App(): JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lattice Mobile</Text>
      <Text>Connected core: {coreName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
});
