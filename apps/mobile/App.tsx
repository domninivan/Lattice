import { configureApiClient, name as coreName, useAppStore } from '@lattice/client-core';
import { Text, View } from 'react-native';

import type { JSX } from 'react';
import './global.css';

configureApiClient(process.env.EXPO_PUBLIC_API_URL);

export default function App(): JSX.Element {
  const activeRoomId = useAppStore((s) => s.activeRoomId);

  return (
    <View className="p-6 flex-1 items-center justify-center">
      <Text className="mb-2 text-xl font-semibold">Lattice Mobile</Text>
      <Text>Connected core: {coreName}</Text>
      <Text>Active room: {activeRoomId ?? 'none'}</Text>
    </View>
  );
}
