import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors, spacing, tabBarSpace} from '../theme';

// Placeholder values until the native usage module is connected.
const goalMinutes = 120;
const usedMinutes = 0;
const streakDays = 0;

const DAYS = [
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
];

function greetingLabel(): string {
  const now = new Date();
  const h = now.getHours();
  const part = h < 12 ? 'MORNING' : h < 17 ? 'AFTERNOON' : h < 21 ? 'EVENING' : 'NIGHT';
  return `${DAYS[now.getDay()]} ${part}`;
}

type Tile = {title: string; subtitle: string; target: string};

const tiles: Tile[] = [
  {title: 'Focus timer', subtitle: 'Work in blocks with breaks', target: 'Focus'},
  {title: 'App limits', subtitle: 'Reminder when a limit is hit', target: 'Apps'},
];

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const nav = useNavigation<BottomTabNavigationProp<ParamListBase>>();
  const pct = Math.min(usedMinutes / goalMinutes, 1) * 100;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {paddingTop: insets.top + spacing.md, paddingBottom: tabBarSpace},
      ]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>{greetingLabel()}</Text>
          <Text style={styles.hello}>Hey there</Text>
          <Text style={styles.sub}>One scroll at a time.</Text>
        </View>
        <View style={styles.streak}>
          <Text style={styles.streakNum}>🔥 {streakDays}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
        </View>
      </View>

      <View style={styles.hero}>
        <View style={[styles.circle, styles.circleA]} />
        <View style={[styles.circle, styles.circleB]} />
        <Text style={styles.heroLabel}>Screen time today</Text>
        <Text style={styles.heroBig}>
          {usedMinutes}
          <Text style={styles.heroUnit}> min</Text>
        </Text>
        <View style={styles.track}>
          <View style={[styles.fill, {width: `${pct}%`}]} />
        </View>
        <Text style={styles.heroLabel}>
          {usedMinutes} / {goalMinutes} min daily goal
        </Text>
      </View>

      <Text style={styles.section}>Quick actions</Text>
      <View style={styles.row}>
        {tiles.map(t => (
          <Pressable
            key={t.title}
            style={styles.tile}
            onPress={() => nav.navigate(t.target)}>
            <Text style={styles.tileTitle}>{t.title}</Text>
            <Text style={styles.tileSub}>{t.subtitle}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.section}>Most used apps</Text>
      <View style={styles.tile}>
        <Text style={styles.tileSub}>
          No data yet. Usage tracking is connected in the next step.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.bg},
  content: {paddingHorizontal: spacing.md},
  header: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg},
  headerText: {flex: 1},
  eyebrow: {color: colors.muted, fontSize: 12, letterSpacing: 1.2, fontWeight: '600'},
  hello: {color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 4},
  sub: {color: colors.muted, fontSize: 14, marginTop: 4},
  streak: {
    alignSelf: 'flex-start',
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    elevation: 3,
  },
  streakNum: {color: colors.text, fontSize: 16, fontWeight: '800'},
  streakLabel: {color: colors.muted, fontSize: 10},
  hero: {
    backgroundColor: colors.accent,
    borderRadius: 28,
    padding: spacing.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  circle: {position: 'absolute', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999},
  circleA: {width: 220, height: 220, right: -60, top: -70},
  circleB: {width: 160, height: 160, right: 40, bottom: -90},
  heroLabel: {color: colors.onAccentMuted, fontSize: 14},
  heroBig: {color: colors.onAccent, fontSize: 56, fontWeight: '800', marginVertical: spacing.sm},
  heroUnit: {fontSize: 20, fontWeight: '600'},
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  fill: {height: 8, backgroundColor: colors.onAccent},
  section: {color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: spacing.sm},
  row: {flexDirection: 'row', gap: 12, marginBottom: spacing.lg},
  tile: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  tileTitle: {color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4},
  tileSub: {color: colors.muted, fontSize: 13},
});