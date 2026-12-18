import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout } from '../components/AuthLayout';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Spacing } from '../theme/colors';
import { AuthStackParamList } from '../types/navigation';
import { isValidEmail } from '../utils/validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'AdminLogin'>;

interface LoginErrors {
  email?: string;
  password?: string;
}

export function AdminLoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const clearError = (field: keyof LoginErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: LoginErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Admin email is required';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    // Placeholder until Spring Boot auth endpoint is connected.
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert(
        'Admin Login Ready',
        `Validated credentials for ${email.trim()}. Connect the Spring Boot backend API next to authenticate.`
      );
    }, 300);
  };

  return (
    <AuthLayout
      title="Admin Sign In"
      subtitle="Access your parking space dashboard, manage slots, and monitor reservations."
      footerPrompt="Need an admin account?"
      footerActionLabel="Create Account"
      onFooterActionPress={() => navigation.navigate('AdminSignUp')}
    >
      <FormInput
        label="Admin Email"
        icon="mail-outline"
        placeholder="admin@parkingspace.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          clearError('email');
        }}
        error={errors.email}
      />

      <FormInput
        label="Password"
        icon="lock-closed-outline"
        placeholder="Enter your password"
        isPassword
        autoCapitalize="none"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          clearError('password');
        }}
        error={errors.password}
      />

      <View style={styles.forgotRow}>
        <Pressable
          onPress={() =>
            Alert.alert(
              'Reset Password',
              'Password recovery will be wired once the backend is connected.'
            )
          }
          hitSlop={8}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>
      </View>

      <PrimaryButton
        title="Sign In as Admin"
        onPress={handleLogin}
        loading={submitting}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -Spacing.xs,
    marginBottom: Spacing.lg,
  },
  forgotText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});
