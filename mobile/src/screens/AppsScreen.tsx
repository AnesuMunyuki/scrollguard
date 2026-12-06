import React from 'react';
import {StyleSheet, Text} from 'react-native';
import Card from '../components/Card';
import Screen from '../components/Screen';
import {colors, spacing} from '../theme';

export default function AppsScreen() {
  return (
    <Screen>
      <Text style={styles.heading}>Apps</Text>
      <Card>
        <Text style={styles.title}>Monitored apps</Text>
        <Text style={styles.muted}>
          You haven't selected any apps yet. Choosing apps and setting daily
          limits comes after usage tracking works.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {color: colors.text, fontSize: 32, fontWeight: '800', marginBottom: spacing.lg},
  title: {color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: spacing.sm},
  muted: {color: colors.muted, fontSize: 14},
});