export const isValidEmail = (email) => {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(String(email).toLowerCase());
};

export const isValidPhoneNumber = (phone) => {
  if (!phone) return false;
  const regex = /^\+?[0-9]{7,15}$/; 
  return regex.test(phone);
};
