import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { c, f, themed } from '../theme';

// A bottom sheet used for notes, reports, editing and the editor key.
export function Sheet({ visible, title, onClose, children }: { visible: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView style={st.wrap} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Pressable style={st.scrim} onPress={onClose} accessibilityLabel="Close" />
        <View style={st.sheet}>
          <Text style={st.title}>{title}</Text>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function Btn({ label, onPress, kind = 'solid', disabled }: { label: string; onPress: () => void; kind?: 'solid' | 'ghost'; disabled?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={[st.btn, kind === 'solid' ? st.solid : st.ghost, disabled && { opacity: 0.5 }]}
    >
      <Text style={[st.btnText, { color: kind === 'solid' ? c.ink : c.text }]}>{label}</Text>
    </Pressable>
  );
}

export const sheetStyles = themed(() => StyleSheet.create({
  input: {
    borderWidth: 1, borderColor: c.border, borderRadius: 12, padding: 14, color: c.text,
    fontFamily: f.regular, fontSize: 17, lineHeight: 26, textAlignVertical: 'top', backgroundColor: c.ground,
  },
  label: { fontFamily: f.medium, fontSize: 14, color: c.muted, marginTop: 16, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 12, marginTop: 20 },
  hint: { fontFamily: f.regular, fontSize: 15, lineHeight: 22, color: c.muted, marginBottom: 12 },
}));

const st = themed(() => StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'flex-end' },
  scrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet: { backgroundColor: c.panel, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 24, paddingBottom: 32, maxHeight: '88%' },
  title: { fontFamily: f.semi, fontSize: 20, color: c.text, marginBottom: 14 },
  btn: { flexGrow: 1, flexBasis: 0, minHeight: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  solid: { backgroundColor: c.accent },
  ghost: { borderWidth: 1, borderColor: c.border },
  btnText: { fontFamily: f.semi, fontSize: 16 },
}));
