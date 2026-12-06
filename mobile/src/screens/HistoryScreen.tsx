import React from 'react';
import {StyleSheet, Text} from 'react-native';
import Card from '../components/Card';
import Screen from '../components/Screen';
import {colors, spacing} from '../theme';

export default function HistoryScreen() {
  return (
    <Screen>
      <Text style={styles.heading}>History</Text>
      <Card>
        <Text style={styles.title}>Usage history</Text>
        <Text style={styles.muted}>
          Daily history appears here once usage data is being recorded.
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