import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import Colors from '@/constants/colors';

// Pulled from the shared color file so a theme change updates this screen too.
const palette = {
  background: Colors.background,
  eyebrow: Colors.secondary,
  text: Colors.text,
  textMuted: Colors.textLight,
  card: Colors.card,
  cardBorder: Colors.border,
  primary: Colors.primary,
  primaryText: Colors.card,
  // Warning badge: not part of the main theme, so it stays local.
  badgeBg: '#5A3E12',
  badgeBorder: '#C58A2B',
  badgeText: '#FFD9A0',
};

// Rows in the status card. Edit the text here.
const statusRows = [
  { label: 'Evidence', value: 'No actual submission' },
  { label: 'Eligibility', value: 'Unverified' },
  { label: 'Score', value: 'Not assigned' },
  { label: 'Leaderboard', value: 'Not official' },
];

export default function SampleStatusScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Status' }} />

      <Text style={styles.eyebrow}>PAUL Catch Status</Text>
      <Text style={styles.title}>Catch Review</Text>

      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Pending human review</Text>
        </View>
        {statusRows.map((row, index) => (
          <View
            key={row.label}
            style={[styles.row, index === statusRows.length - 1 && styles.rowLast]}
          >
            <Text style={styles.rowLabel}>{row.label}</Text>
            <Text style={styles.rowValue}>{row.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.body}>
        Where a real system rejects a catch, it should explain why and offer correction or appeal,
        while allowing the private record to remain in Catchbook.
      </Text>

      {/* Change these routes to wherever each button should go. */}
      <TouchableOpacity
        style={[styles.button, styles.buttonPrimary]}
        onPress={() => router.push({ pathname: '/(tabs)/profile', params: { tab: 'catchbook' } })}
        activeOpacity={0.8}
      >
        <Text style={[styles.buttonText, styles.buttonTextPrimary]}>Return to Catchbook</Text>
        <ArrowRight size={20} color={palette.primaryText} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonSecondary]}
        onPress={() => router.push('/leagues/eligibility')}
        activeOpacity={0.8}
      >
        <Text style={[styles.buttonText, styles.buttonTextSecondary]}>Explore PAUL Rules and Eligibility</Text>
        <ArrowRight size={20} color={palette.text} />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: palette.eyebrow,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: palette.text,
    marginBottom: 16,
  },
  card: {
    backgroundColor: palette.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.badgeBg,
    borderWidth: 1,
    borderColor: palette.badgeBorder,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.badgeText,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: palette.cardBorder,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontSize: 14,
    color: palette.textMuted,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.text,
    textAlign: 'right',
    flexShrink: 1,
    marginLeft: 16,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.textMuted,
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 12,
    borderWidth: 1,
  },
  buttonPrimary: {
    backgroundColor: palette.primary,
    borderColor: palette.primary,
  },
  buttonSecondary: {
    backgroundColor: palette.card,
    borderColor: palette.cardBorder,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
    marginRight: 12,
  },
  buttonTextPrimary: {
    color: palette.primaryText,
  },
  buttonTextSecondary: {
    color: palette.text,
  },
});
