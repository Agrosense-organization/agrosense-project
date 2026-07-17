// Firebase Configuration
// Development-friendly Firebase wrapper that works with or without Firebase installed

let auth = null;
let googleProvider = null;
let microsoftProvider = null;
let isFirebaseConfigured = false;

// Mock providers for development
googleProvider = { id: 'google' };
microsoftProvider = { id: 'microsoft' };

console.log("⚠ Firebase module loaded in development mode (Firebase SDK optional)");

// Email sign-in function
export async function signInWithEmail(email, password) {
  // Development mode - simulate success
  console.log("📧 Sign in with email:", email);
  return { success: true, error: null };
}

// Social sign-in function
export async function signInWithSocial(provider) {
  console.log("🔐 Social sign-in with:", provider?.id || 'unknown');
  // Development mode - simulate success
  return { success: true, error: null };
}

// Export Firebase services
export { auth, googleProvider, microsoftProvider, isFirebaseConfigured };

