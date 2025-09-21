// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (basic international format)
const PHONE_REGEX = /^\+?[\d\s\-()]{10,}$/;

export const validation = {
  email: (email: string): string | undefined => {
    if (!email.trim()) return 'Email is required';
    if (!EMAIL_REGEX.test(email)) return 'Invalid email format';
    return undefined;
  },

  phone: (phone: string): string | undefined => {
    if (!phone.trim()) return 'Phone number is required';
    if (!PHONE_REGEX.test(phone)) return 'Invalid phone number format';
    return undefined;
  },

  emailOrPhone: (value: string): string | undefined => {
    if (!value.trim()) return 'Email or phone number is required';
    
    // Check if it looks like an email
    if (value.includes('@')) {
      return validation.email(value);
    }
    
    // Otherwise treat as phone
    return validation.phone(value);
  },

  password: (password: string): string | undefined => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return undefined;
  },

  confirmPassword: (password: string, confirmPassword: string): string | undefined => {
    if (!confirmPassword) return 'Please confirm your password';
    if (password !== confirmPassword) return 'Passwords do not match';
    return undefined;
  },

  required: (value: string, fieldName: string = 'This field'): string | undefined => {
    if (!value?.trim()) return `${fieldName} is required`;
    return undefined;
  },

  minLength: (value: string, min: number, fieldName: string = 'This field'): string | undefined => {
    if (value?.length < min) return `${fieldName} must be at least ${min} characters`;
    return undefined;
  },

  maxLength: (value: string, max: number, fieldName: string = 'This field'): string | undefined => {
    if (value?.length > max) return `${fieldName} must be no more than ${max} characters`;
    return undefined;
  }
};

// Helper to validate multiple fields
export function validateFields<T extends Record<string, any>>(
  values: T,
  rules: Partial<Record<keyof T, (value: any) => string | undefined>>
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};

  for (const field in rules) {
    const validate = rules[field];
    if (validate) {
      const error = validate(values[field]);
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
}