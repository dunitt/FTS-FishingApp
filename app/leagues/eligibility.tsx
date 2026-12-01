import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { ArrowLeft } from 'lucide-react-native';


// Pulled from the shared color file so a theme change updates this screen too.
const palette = {
  background: Colors.background,
  eyebrow: Colors.secondary,
  text: Colors.text,
  textMuted: Colors.textLight,
  card: Colors.card,
  cardBorder: Colors.border,
  buttonBg: Colors.card,
  badgeBg: '#5A3E12',
  badgeBorder: '#C58A2B',
  badgeText: '#FFD9A0',
};

// The three decisions in the first card. Edit the text here.
const decisions = [
  'FTS account: access app features.',
  'SFA membership: join a community.',
  'PAUL enrollment: accept competition-specific rules and evidence handling.',
];

export default function EligibilityScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Eligibility' }} />
      <Text style={styles.eyebrow}>PAUL · NOT AUTOMATIC</Text>
      <Text style={styles.title}>Before joining</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Three different decisions</Text>
        {decisions.map((text, index) => (
          <Text key={text} style={styles.listItem}>
            {index + 1}. {text}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Founder rules pending</Text>
        </View>
        <Text style={styles.cardBody}>
          Shore-only eligibility, exact season dates, connected-water definitions, species list,
          scores and appeal rights must be finalized before launch.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.smallButton}
        onPress={() => router.push('/leagues/register')}
        activeOpacity={0.8}
      >
        <Text style={styles.smallButtonText}>Apply Here</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.8}
      >
        <ArrowLeft size={20} color={palette.text} />  
        <Text style={styles.backButtonText}>Back to PAUL</Text>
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
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.text,
    marginBottom: 10,
  },
  listItem: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.textMuted,
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.textMuted,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.badgeBg,
    borderWidth: 1,
    borderColor: palette.badgeBorder,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.badgeText,
  },
  smallButton: {
    backgroundColor: palette.buttonBg,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 32,
    alignItems: 'center',
  },
  smallButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.text,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: palette.buttonBg,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 18,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.text,
  },
});
