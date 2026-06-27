const ADMIN_AUTH_KEY = "rr_admin_authenticated";
const ADMIN_PASSWORD_KEY = "rr_admin_password";
const DEFAULT_ADMIN_PASSWORD = "admin123";

function getSavedPassword(): string {
  return localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_ADMIN_PASSWORD;
}

export function loginAdmin(password: string): boolean {
  const isValid = password === getSavedPassword();
  if (isValid) {
    localStorage.setItem(ADMIN_AUTH_KEY, "true");
  }
  return isValid;
}

export function isAdminAuthenticated(): boolean {
  return localStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_AUTH_KEY);
}
