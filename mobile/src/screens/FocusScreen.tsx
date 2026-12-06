import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Screen from '../components/Screen';
import {colors, spacing} from '../theme';

export default function FocusScreen() {
  return (
    <Screen>
      <Text style={styles.heading}>Focus</Text>
      <View style={styles.hero}>
        <Text style={styles.heroLabel}>Focus session</Text>
        <Text style={styles.timer}>25:00</Text>
        <Text style={styles.heroLabel}>
          The configurable timer is built in a later step.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {color: colors.text, fontSize: 32, fontWeight: '800', marginBottom: spacing.lg},
  hero: {backgroundColor: colors.accent, borderRadius: 28, padding: spacing.lg},
  heroLabel: {color: colors.onAccentMuted, fontSize: 14},
  timer: {color: colors.onAccent, fontSize: 64, fontWeight: '800', marginVertical: spacing.md},
});