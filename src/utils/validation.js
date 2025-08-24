export function isValidPhone(phone) {
  return /^\+254\d{9}$/.test(phone)
}
