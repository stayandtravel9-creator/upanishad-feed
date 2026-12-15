import React, { useEffect, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TiroDevanagariSanskrit_400Regular } from '@expo-google-fonts/tiro-devanagari-sanskrit';
import { Mukta_400Regular, Mukta_500Medium, Mukta_600SemiBold } from '@expo-google-fonts/mukta';
import { StoreProvider, useStore } from './src/store';
import { c } from './src/theme';
import { FeedScreen } from './src/screens/FeedScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { SavedScreen } from './src/screens/SavedScreen';
import { EditorScreen } from './src/screens/EditorScreen';

type Screen = 'feed' | 'settings' | 'saved' | 'editor';

function Root() {
  const { ready } = useStore();
  const [screen, setScreen] = useState<Screen>('feed');

  // Android back button: editor -> settings -> feed -> leave the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'feed') return false;
      setScreen(screen === 'editor' ? 'settings' : 'feed');
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  if (!ready) return <View style={{ flex: 1, backgroundColor: c.ground }} />;

  return (
    <View style={{ flex: 1, backgroundColor: c.ground }}>
      {/* The feed stays mounted so the reader returns to the same verse. */}
      <FeedScreen onOpen={setScreen} visible={screen === 'feed'} />
      {screen === 'settings' && <SettingsScreen onBack={() => setScreen('feed')} onEditor={() => setScreen('editor')} />}
      {screen === 'saved' && <SavedScreen onBack={() => setScreen('feed')} />}
      {screen === 'editor' && <EditorScreen onBack={() => setScreen('settings')} />}
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ TiroDevanagariSanskrit_400Regular, Mukta_400Regular, Mukta_500Medium, Mukta_600SemiBold });
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {loaded ? (
        <StoreProvider>
          <Root />
        </StoreProvider>
      ) : (
        <View style={{ flex: 1, backgroundColor: c.ground }} />
      )}
    </SafeAreaProvider>
  );
}
