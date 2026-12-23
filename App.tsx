import React, { useEffect, useState } from 'react';
import { BackHandler, Platform, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TiroDevanagariSanskrit_400Regular } from '@expo-google-fonts/tiro-devanagari-sanskrit';
import { AnekDevanagari_400Regular, AnekDevanagari_500Medium, AnekDevanagari_600SemiBold } from '@expo-google-fonts/anek-devanagari';
import { Eczar_600SemiBold } from '@expo-google-fonts/eczar';
import { StoreProvider, useStore } from './src/store';
import { c } from './src/theme';
import { FeedScreen } from './src/screens/FeedScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { SavedScreen } from './src/screens/SavedScreen';
import { EditorScreen } from './src/screens/EditorScreen';
import { MeditateScreen } from './src/screens/MeditateScreen';
import { MedEditorScreen } from './src/screens/MedEditorScreen';
import { OpeningScreen } from './src/screens/OpeningScreen';
import { TextsScreen } from './src/screens/TextsScreen';
import { JyotishScreen } from './src/screens/JyotishScreen';
import { JyotishEditorScreen } from './src/screens/JyotishEditorScreen';
import { WelcomeEditorScreen } from './src/screens/WelcomeEditorScreen';
import { Ambience } from './src/sound';

type Screen = 'feed' | 'settings' | 'saved' | 'editor' | 'meditate' | 'medEditor' | 'texts' | 'welcomeEditor' | 'jyotish' | 'jyotishEditor';

function Root() {
  const { ready, opened, sound, theme } = useStore();
  const [screen, setScreen] = useState<Screen>('feed');

  // Android back button: one level up each time, then leave the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'feed') return false;
      setScreen(screen === 'medEditor' || screen === 'welcomeEditor' || screen === 'jyotishEditor' ? 'editor' : screen === 'editor' ? 'settings' : 'feed');
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  if (!ready) return <View style={{ flex: 1, backgroundColor: c.ground }} />;
  if (!opened) return <OpeningScreen key={theme} />;
  const playing = sound && screen !== 'meditate';

  return (
    <View key={theme} style={{ flex: 1, backgroundColor: c.ground }}>
      <StatusBar style={c.light ? 'dark' : 'light'} />
      <Ambience on={playing} />
      {/* The feed stays mounted so the reader returns to the same verse. */}
      <FeedScreen onOpen={setScreen} visible={screen === 'feed'} />
      {screen === 'settings' && <SettingsScreen onBack={() => setScreen('feed')} onEditor={() => setScreen('editor')} />}
      {screen === 'texts' && <TextsScreen onBack={() => setScreen('feed')} />}
      {screen === 'saved' && <SavedScreen onBack={() => setScreen('feed')} />}
      {screen === 'editor' && <EditorScreen onBack={() => setScreen('settings')} onMeditation={() => setScreen('medEditor')} onWelcome={() => setScreen('welcomeEditor')} onJyotish={() => setScreen('jyotishEditor')} />}
      {screen === 'jyotish' && <JyotishScreen onBack={() => setScreen('feed')} />}
      {screen === 'jyotishEditor' && <JyotishEditorScreen onBack={() => setScreen('editor')} />}
      {screen === 'welcomeEditor' && <WelcomeEditorScreen onBack={() => setScreen('editor')} />}
      {screen === 'medEditor' && <MedEditorScreen onBack={() => setScreen('editor')} />}
      {screen === 'meditate' && <MeditateScreen onBack={() => setScreen('feed')} />}
    </View>
  );
}

// The frame around the app: on a wide browser window the app stays a phone-width column.
function Frame({ children }: { children: React.ReactNode }) {
  useStore(); // redraw the frame when the theme changes
  return (
    <View style={{ flex: 1, backgroundColor: c.deep, alignItems: 'center' }}>
      <StatusBar style={c.light ? 'dark' : 'light'} />
      <View style={{ flex: 1, width: '100%', maxWidth: Platform.OS === 'web' ? 480 : undefined, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ TiroDevanagariSanskrit_400Regular, AnekDevanagari_400Regular, AnekDevanagari_500Medium, AnekDevanagari_600SemiBold, Eczar_600SemiBold });
  return (
    <SafeAreaProvider>
      {loaded ? (
        <StoreProvider>
          <Frame>
            <Root />
          </Frame>
        </StoreProvider>
      ) : (
        <View style={{ flex: 1, backgroundColor: c.deep }} />
      )}
    </SafeAreaProvider>
  );
}
