export const passwordIsValid = (pwd) =>
  /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && pwd.length >= 6;
