export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export const validateTextField = (
  value: string,
  min: number = 2,
  max: number = 20,
): ValidationResult => {
  // Check if value exists
  if (!value || value.trim().length === 0) {
    return { isValid: false, message: "Selection cannot be empty" };
  }

  // Check for numbers
  if (/\d/.test(value)) {
    return { isValid: false, message: "Numbers are not allowed" };
  }

  // Check for special characters (allowing only letters and spaces)
  if (/[^a-zA-Z\s]/.test(value)) {
    return { isValid: false, message: "Special characters are not allowed" };
  }

  // Check min length
  if (value.length < min) {
    return {
      isValid: false,
      message: `Minimum ${min} characters required`,
    };
  }

  // Check max length
  if (value.length > max) {
    return {
      isValid: false,
      message: `Maximum ${max} characters allowed`,
    };
  }

  return { isValid: true };
};
