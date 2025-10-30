export const validateForm = (formData) => {
  const errors = {};

  // Full Name validation
  if (!formData.fullName.trim()) {
    errors.fullName = 'Full Name is required';
  }

  // Phone Number validation
  if (!formData.phoneNumber) {
    errors.phoneNumber = 'Phone Number is required';
  } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
    errors.phoneNumber = 'Phone Number must be 10 digits';
  }

  // Street Address validation
  if (!formData.streetAddress.trim()) {
    errors.streetAddress = 'Street Address is required';
  }

  // City validation
  if (!formData.city.trim()) {
    errors.city = 'City is required';
  }

  // State validation
  if (!formData.state.trim()) {
    errors.state = 'State is required';
  }

  // Pincode validation
  if (!formData.pincode) {
    errors.pincode = 'Pincode is required';
  } else if (!/^\d{6}$/.test(formData.pincode)) {
    errors.pincode = 'Pincode must be 6 digits';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};