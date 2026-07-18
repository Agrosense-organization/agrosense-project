// Firebase Configuration
// Development-friendly Firebase wrapper that works with or without Firebase installed

let auth = null;
let googleProvider = null;
let microsoftProvider = null;
let isFirebaseConfigured = false;
let currentUser = null;
const STORAGE_KEY = "agrosense_current_user";

// Mock providers for development
googleProvider = { id: 'google' };
microsoftProvider = { id: 'microsoft' };

const loadCurrentUser = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn("Unable to load current user from storage", error);
    return null;
  }
};

const saveCurrentUser = (user) => {
  currentUser = user;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (error) {
    console.warn("Unable to save current user to storage", error);
  }
};

const clearCurrentUser = () => {
  currentUser = null;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to remove current user from storage", error);
  }
};

const createUserProfile = ({ name, email }) => {
  const displayName = name || email.split("@")[0];
  return {
    name: displayName,
    email,
    phone: "+91 7670927688",
    role: "Lead Agronomist & Farm Owner",
    location: "Green Acres Farm, Grid 4B",
    joinedDate: "April 2025",
    farmSize: "45 Hectares",
    primaryCrops: ["Wheat", "Tomatoes", "Apples"],
  };
};

currentUser = loadCurrentUser();

console.log("⚠ Firebase module loaded in development mode (Firebase SDK optional)");

// Email sign-in function
export async function signInWithEmail(email, password) {
  console.log("📧 Sign in with email:", email);

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  const user = createUserProfile({ name: email.split("@")[0], email });
  saveCurrentUser(user);
  return { success: true, error: null, user };
}

// Email sign-up function
export async function signUpWithEmail(name, email, password) {
  console.log("📝 Sign up with email:", email, name);

  if (!name || !email || !password) {
    return { success: false, error: "Name, email, and password are required." };
  }

  const user = createUserProfile({ name, email });
  saveCurrentUser(user);
  return { success: true, error: null, user };
}

// Social sign-in function
export async function signInWithSocial(provider) {
  console.log("🔐 Social sign-in with:", provider?.id || 'unknown');

  const user = createUserProfile({ name: provider?.id === 'google' ? 'Google Farmer' : 'Microsoft Farmer', email: `${provider?.id}@agrosense.dev` });
  saveCurrentUser(user);
  return { success: true, error: null, user };
}

export function getCurrentUser() {
  if (!currentUser) {
    currentUser = loadCurrentUser();
  }
  return currentUser;
}

export function signOut() {
  clearCurrentUser();
  return { success: true };
}

// Export Firebase services
export { auth, googleProvider, microsoftProvider, isFirebaseConfigured };

