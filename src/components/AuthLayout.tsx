import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing } from '../theme/colors';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  footerPrompt: string;
  footerActionLabel: string;
  onFooterActionPress: () => void;
  children: React.ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  footerPrompt,
  footerActionLabel,
  onFooterActionPress,
  children,
}: AuthLayoutProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandHeader}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoLetter}>P</Text>
            </View>
            <View style={styles.adminPill}>
              <Ionicons name="shield-checkmark" size={14} color={Colors.primary} />
              <Text style={styles.adminPillText}>ADMIN PORTAL</Text>
            </View>
          </View>

          <View style={styles.headingBlock}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardAccentBar} />
            <View style={styles.cardBody}>{children}</View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerPrompt}>{footerPrompt} </Text>
            <Pressable onPress={onFooterActionPress} hitSlop={8}>
              <Text style={styles.footerAction}>{footerActionLabel}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primaryPressed,
  },
  logoLetter: {
    color: Colors.textOnPrimary,
    fontSize: 26,
    fontWeight: '900',
  },
  adminPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    backgroundColor: Colors.primaryMuted,
    borderColor: Colors.primary,
    borderWidth: 1,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md - 4,
    paddingVertical: Spacing.xs + 2,
  },
  adminPillText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headingBlock: {
    marginBottom: Spacing.lg,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: Spacing.xs + 2,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  cardAccentBar: {
    height: 4,
    backgroundColor: Colors.primary,
  },
  cardBody: {
    padding: Spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  footerPrompt: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  footerAction: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
