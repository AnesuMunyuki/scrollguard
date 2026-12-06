import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import AppsScreen from '../screens/AppsScreen';
import FocusScreen from '../screens/FocusScreen';
import HistoryScreen from '../screens/HistoryScreen';
import {colors} from '../theme';

const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    card: colors.card,
    text: colors.text,
    border: colors.border,
    primary: colors.accent,
  },
};

const styles = StyleSheet.create({
  icon: {fontSize: 20},
  iconDim: {opacity: 0.5},
});

const icon =
  (glyph: string) =>
  ({focused}: {focused: boolean}) =>
    <Text style={[styles.icon, !focused && styles.iconDim]}>{glyph}</Text>;

export default function RootNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: '#9A98B5',
          tabBarLabelStyle: {fontSize: 11, marginBottom: 6},
          tabBarStyle: {
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 16,
            height: 68,
            borderRadius: 28,
            backgroundColor: colors.ink,
            borderTopWidth: 0,
            elevation: 10,
          },
        }}>
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{tabBarIcon: icon('🏠')}}
        />
        <Tab.Screen
          name="Apps"
          component={AppsScreen}
          options={{tabBarIcon: icon('📱')}}
        />
        <Tab.Screen
          name="Focus"
          component={FocusScreen}
          options={{tabBarIcon: icon('🎯')}}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{tabBarIcon: icon('📊')}}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}