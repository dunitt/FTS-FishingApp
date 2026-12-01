import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Check } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { useCatchStore } from '@/store/catchStore';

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
};

export default function SelectCatchScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { catches, loadCatches } = useCatchStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.id) {
      loadCatches(user.id);
    }
  }, [user?.id]);

  const handleSubmit = () => {
    if (!selectedId) return;

    // Sample flow only: nothing is saved or sent anywhere yet.
    Alert.alert(
      'Sample submission prepared',
      'Status: pending human review (simulated). No real submission was made.',
      [{ text: 'View status', onPress: () => router.push('/leagues/status') }]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Choose a catch' }} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>PAUL · SAMPLE SUBMISSION</Text>
        <Text style={styles.title}>Choose a catch</Text>
        <Text style={styles.intro}>
          Pick a catch from your Catchbook to prepare for review. Nothing is submitted for real.
        </Text>

        {catches.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              Your Catchbook is empty. Add a catch first, then come back to prepare a submission.
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push('/camera')}
              activeOpacity={0.8}
            >
              <Text style={styles.emptyButtonText}>Add a catch</Text>
            </TouchableOpacity>
          </View>
        ) : (
          catches.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.catchCard, isSelected && styles.catchCardSelected]}
                onPress={() => setSelectedId(item.id)}
                activeOpacity={0.8}
              >
                {item.imageUri ? (
                  <Image source={{ uri: item.imageUri }} style={styles.catchImage} />
                ) : (
                  <View style={[styles.catchImage, styles.catchImagePlaceholder]} />
                )}
                <View style={styles.catchInfo}>
                  <Text style={styles.catchName}>{item.fishName || 'Unknown fish'}</Text>
                  {item.date ? (
                    <Text style={styles.catchDate}>
                      {new Date(item.date).toLocaleDateString()}
                    </Text>
                  ) : null}
                </View>
                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Check size={16} color={palette.primaryText} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.submitButton, !selectedId && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={!selectedId}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>Prepare submission</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 24,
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
  catchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    padding: 12,
    marginBottom: 12,
  },
  catchCardSelected: {
    borderColor: palette.primary,
    borderWidth: 2,
  },
  catchImage: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },
  catchImagePlaceholder: {
    backgroundColor: palette.background,
  },
  catchInfo: {
    flex: 1,
    marginLeft: 12,
  },
  catchName: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.text,
  },
  catchDate: {
    fontSize: 13,
    color: palette.textMuted,
    marginTop: 2,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: palette.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  emptyCard: {
    backgroundColor: palette.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    padding: 16,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.textMuted,
    marginBottom: 14,
  },
  emptyButton: {
    alignSelf: 'flex-start',
    backgroundColor: palette.primary,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  emptyButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.primaryText,
  },
  footer: {
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: palette.cardBorder,
    backgroundColor: palette.background,
  },
  submitButton: {
    backgroundColor: palette.primary,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.primaryText,
  },
});
