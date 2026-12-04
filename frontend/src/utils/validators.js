// Password strength rules matching old_frontend/js/script.js exactly.

export function hasMinLength(password) {
  return password.length >= 8;
}

export function hasUppercase(password) {
  return /[A-Z]/.test(password);
}

export function hasSpecialChar(password) {
  return /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
}

// Returns true only when all password complexity checks pass.
export function isStrongPassword(password) {
  return hasMinLength(password) && hasUppercase(password) && hasSpecialChar(password);
}
