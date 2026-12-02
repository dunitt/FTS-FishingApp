import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import Colors from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';

// Pulled from the shared color file so a theme change updates this screen too.
const palette = {
  background: Colors.background,
  text: Colors.text,
  textMuted: Colors.textLight,
  card: Colors.card,
  cardBorder: Colors.border,
  primary: Colors.primary,
  primaryText: Colors.card,
};

const TEAM_LABELS: Record<string, string> = {
  solo: 'Solo Team',
  duo: '2-Person Team',
  quad: '4-Person Team',
  family: 'Family Team',
};

// Measurement inputs. Change labels or units here.
const measurementFields = [
  { key: 'height', label: 'Height', unit: 'in', placeholder: 'e.g. 70' },
  { key: 'waist', label: 'Waist size', unit: 'in', placeholder: 'e.g. 34' },
  { key: 'weight', label: 'Weight', unit: 'lbs', placeholder: 'e.g. 180' },
] as const;

type FieldKey = (typeof measurementFields)[number]['key'];

export default function RegistrationDetailsScreen() {
  const router = useRouter();
  const { team } = useLocalSearchParams<{ team?: string }>();
  const user = useAuthStore((state) => state.user);

  const [name, setName] = useState(user?.displayName ?? '');
  const [values, setValues] = useState<Record<FieldKey, string>>({
    height: '',
    waist: '',
    weight: '',
  });

  // If the profile finishes loading after this screen opens, fill the name in then.
  useEffect(() => {
    if (user?.displayName && !name) {
      setName(user.displayName);
    }
  }, [user?.displayName]);

  const handleChange = (key: FieldKey, text: string) => {
    // Keep only digits and a decimal point.
    setValues((current) => ({ ...current, [key]: text.replace(/[^0-9.]/g, '') }));
  };

  const handleComplete = () => {
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter your name to continue');
      return;
    }

    const missing = measurementFields.filter((field) => !(parseFloat(values[field.key]) > 0));
    if (missing.length > 0) {
      Alert.alert(
        'Missing Information',
        `Please enter a valid ${missing.map((f) => f.label.toLowerCase()).join(', ')}.`
      );
      return;
    }

    // Sample flow only: nothing is saved or sent anywhere yet.
    const teamLabel = team ? TEAM_LABELS[team] : undefined;
    Alert.alert(
      'Registration Complete!',
      `You have successfully registered for the Amateur League and Application will be reviewed${
        teamLabel ? ` as a ${teamLabel}` : ''
      }. Good luck!`,
      [{ text: 'Back to Feed', onPress: () => router.push('/(tabs)') }]
    );
  };

return (
        <View style={styles.container}>
          <Stack.Screen options={{ title: 'Your details' }} />

          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            automaticallyAdjustKeyboardInsets
          >
        <Text style={styles.title}>Your Details</Text>
        <Text style={styles.subtitle}>
          Confirm your name and enter your measurements to finish registering.
        </Text>

        <View style={styles.field}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={palette.textMuted}
            autoCapitalize="words"
          />
        </View>

        {measurementFields.map((field) => (
          <View key={field.key} style={styles.field}>
            <Text style={styles.label}>
              {field.label} ({field.unit})
            </Text>
            <TextInput
              style={styles.input}
              value={values[field.key]}
              onChangeText={(text) => handleChange(field.key, text)}
              placeholder={field.placeholder}
              placeholderTextColor={palette.textMuted}
              keyboardType="decimal-pad"
            />
          </View>
        ))}

        <TouchableOpacity style={styles.button} onPress={handleComplete} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Complete Registration</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: palette.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: palette.textMuted,
    textAlign: 'center',
    marginBottom: 28,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: palette.text,
  },
  button: {
    backgroundColor: palette.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: palette.primaryText,
    fontSize: 18,
    fontWeight: '600',
  },
});
