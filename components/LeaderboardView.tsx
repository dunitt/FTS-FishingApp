import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import Colors from '@/constants/colors';

// Local palette so the look matches the mockup. Swap these for values from
// '@/constants/colors' later if you want the whole app to share one theme.
const palette = {
  eyebrow: Colors.secondary,
  text: Colors.text,
  textMuted: Colors.textLight,
  textFaint: Colors.textLight,
  card: Colors.card,
  cardBorder: Colors.border,
  divider: Colors.border,
  primary: Colors.primary,
  primaryText: Colors.card,
  secondaryBg: Colors.card,
};

// Rows in the info card. Edit the text here.
const infoRows = [
  { label: 'Competition levels', value: 'Amateur → Semi-pro → Pro' },
  { label: 'Proposed season', value: 'April–April' },
  { label: 'Species selection', value: 'Three species' },
  { label: 'Water diversity', value: 'Five distinct connected waters' },
];

export default function LeaderboardView() {
  const router = useRouter();

  const handleEnrollment = () => {
    router.push('/leagues/eligibility');
  };

  // To bring back the "host a tournament" flow, point a button at:
  // router.push('/leagues/host-tournament');
  const handleComingSoon = (title: string) => {
    Alert.alert(title, 'This part of the league is still being planned.');
  };

  const actions = [
    {
      label: 'Review eligibility and enrollment',
      primary: true,
      onPress: handleEnrollment,
    },
    {
      label: 'Prepare a catch submission',
      primary: false,
      onPress: () => router.push('/leagues/select-catch'),
    },
    {
      label: 'View sample review status',
      primary: false,
      onPress: () => router.push('/leagues/status'),
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>COMPETITIVE CREW · PAUL</Text>
      <Text style={styles.title}>Compete with clarity.</Text>
      <Text style={styles.intro}>
        Professional Anglers United League is a proposed shore-based competition. These are
        planning concepts, <Text style={styles.introBold}>not active official rules.</Text>
      </Text>

      <View style={styles.infoCard}>
        {infoRows.map((row) => (
          <View key={row.label} style={styles.infoRow}>
            <Text style={styles.infoLabel}>{row.label}</Text>
            <Text style={styles.infoValue}>{row.value}</Text>
          </View>
        ))}
        <Text style={styles.infoNote}>
          Precise eligibility, water counting, scoring, promotions and appeals require founder
          decisions.
        </Text>
      </View>

      {actions.map((action) => (
        <TouchableOpacity
          key={action.label}
          style={[styles.button, action.primary ? styles.buttonPrimary : styles.buttonSecondary]}
          onPress={action.onPress}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.buttonText,
              action.primary ? styles.buttonTextPrimary : styles.buttonTextSecondary,
            ]}
          >
            {action.label}
          </Text>
          <ArrowRight
            size={20}
            color={action.primary ? palette.primaryText : palette.text}
          />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 12,
  },
  intro: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.textMuted,
    marginBottom: 20,
  },
  introBold: {
    fontWeight: '700',
    color: palette.text,
  },
  infoCard: {
    backgroundColor: palette.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 16,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: palette.divider,
  },
  infoLabel: {
    fontSize: 14,
    color: palette.textMuted,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.text,
    textAlign: 'right',
    flexShrink: 1,
    marginLeft: 16,
  },
  infoNote: {
    fontSize: 12,
    lineHeight: 18,
    color: palette.textFaint,
    marginTop: 12,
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
    backgroundColor: palette.secondaryBg,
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
