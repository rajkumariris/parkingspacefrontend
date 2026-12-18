import React, { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout } from '../components/AuthLayout';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { Spacing } from '../theme/colors';
import { AuthStackParamList } from '../types/navigation';
import { isValidEmail, isValidPhone } from '../utils/validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'AdminSignUp'>;

interface SignUpErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

export function AdminSignUpScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const clearError = (field: keyof SignUpErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: SignUpErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter at least 2 characters';
    }

    if (!email.trim()) {
      nextErrors.email = 'Admin email is required';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!phone.trim()) {
      nextErrors.phone = 'Phone number is required';
    } else if (!isValidPhone(phone)) {
      nextErrors.phone = 'Enter a valid phone number';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUp = () => {
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    // Placeholder until Spring Boot registration endpoint is connected.
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert(
        'Admin Account Ready',
        `Validated registration for ${fullName.trim()} (${email.trim()}). Connect the Spring Boot backend API next to save the admin.`,
        [
          {
            text: 'Go to Sign In',
            onPress: () => navigation.navigate('AdminLogin'),
          },
        ]
      );
    }, 300);
  };

  return (
    <AuthLayout
      title="Admin Sign Up"
      subtitle="Register an administrator account to set up and manage parking facilities."
      footerPrompt="Already have an admin account?"
      footerActionLabel="Sign In"
      onFooterActionPress={() => navigation.navigate('AdminLogin')}
    >
      <FormInput
        label="Full Name"
        icon="person-outline"
        placeholder="Alex Morgan"
        autoCapitalize="words"
        value={fullName}
        onChangeText={(text) => {
          setFullName(text);
          clearError('fullName');
        }}
        error={errors.fullName}
      />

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
        label="Phone Number"
        icon="call-outline"
        placeholder="+1 555 014 8820"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={(text) => {
          setPhone(text);
          clearError('phone');
        }}
        error={errors.phone}
      />

      <FormInput
        label="Password"
        icon="lock-closed-outline"
        placeholder="Minimum 6 characters"
        isPassword
        autoCapitalize="none"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          clearError('password');
        }}
        error={errors.password}
      />

      <FormInput
        label="Confirm Password"
        icon="shield-checkmark-outline"
        placeholder="Re-enter your password"
        isPassword
        autoCapitalize="none"
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          clearError('confirmPassword');
        }}
        error={errors.confirmPassword}
      />

      <PrimaryButton
        title="Create Admin Account"
        onPress={handleSignUp}
        loading={submitting}
        style={styles.submitButton}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  submitButton: {
    marginTop: Spacing.sm,
  },
});
