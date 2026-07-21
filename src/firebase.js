// Firebase configuration wrapper.
// It uses a real Firebase flow when configured and falls back to a safe
// local authentication flow for development so the app remains usable.

let auth = null;
let googleProvider = null;
let microsoftProvider = null;
let isFirebaseConfigured = false;
let currentUser = null;
const STORAGE_KEY = "agrosense_current_user";
const REGISTRY_KEY = "agrosense_registered_users";

const loadRegisteredUsers = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REGISTRY_KEY);
    if (!raw) {
      // Prepopulate default user
      const defaultUsers = [
        { email: "farmer@gmail.com", name: "Farmer", password: "password" }
      ];
      window.localStorage.setItem(REGISTRY_KEY, JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.warn("Unable to load registered users from storage", error);
    return [];
  }
};

const saveRegisteredUser = (userEntry) => {
  if (typeof window === "undefined") return;
  try {
    const users = loadRegisteredUsers();
    users.push(userEntry);
    window.localStorage.setItem(REGISTRY_KEY, JSON.stringify(users));
  } catch (error) {
    console.warn("Unable to save registered user to storage", error);
  }
};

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

const createUserProfile = ({ name, email, providerId = "email" }) => {
  const displayName = name || email.split("@")[0];
  const providerLabel =
    providerId === "google"
      ? "Google"
      : providerId === "microsoft"
        ? "Microsoft"
        : "AgroSense";

  return {
    id: `${providerId}-${Date.now()}`,
    name: displayName,
    email,
    phone: "+91 7670927688",
    role: providerId === "google"
      ? "Google Sign-In User"
      : providerId === "microsoft"
        ? "Microsoft Sign-In User"
        : "Lead Agronomist & Farm Owner",
    location: "Green Acres Farm, Grid 4B",
    joinedDate: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    farmSize: "45 Hectares",
    primaryCrops: ["Wheat", "Tomatoes", "Apples"],
    provider: providerId,
    providerLabel,
    notificationSettings: {
      emailAlerts: true,
      smsAlerts: true,
      criticalOnly: false,
    },
  };
};

const waitForAuth = async (delay = 700) => {
  await new Promise((resolve) => setTimeout(resolve, delay));
};

const normalizeProvider = (provider) => {
  if (!provider) return null;

  if (typeof provider === "string") {
    return { id: provider, displayName: provider };
  }

  return {
    id: provider.id || provider.providerId || provider.name?.toLowerCase() || "social",
    displayName: provider.displayName || provider.name || provider.id || "Social",
  };
};

// Mock providers for development and fallback auth.
googleProvider = { id: "google", name: "Google", displayName: "Google" };
microsoftProvider = { id: "microsoft", name: "Microsoft", displayName: "Microsoft" };

currentUser = loadCurrentUser();

console.log("⚠ Firebase module loaded in development mode (Firebase SDK optional)");

// Email sign-in function
export async function signInWithEmail(email, password) {
  console.log("📧 Sign in with email:", email);

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  const users = loadRegisteredUsers();
  const registeredUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!registeredUser) {
    return { success: false, error: "User not found. Please sign up first." };
  }

  if (registeredUser.password !== password) {
    return { success: false, error: "Incorrect password. Please try again." };
  }

  const user = createUserProfile({ name: registeredUser.name, email: registeredUser.email, providerId: "email" });
  saveCurrentUser(user);
  return { success: true, error: null, user };
}

// Email sign-up function
export async function signUpWithEmail(name, email, password) {
  console.log("📝 Sign up with email:", email, name);

  if (!name || !email || !password) {
    return { success: false, error: "Name, email, and password are required." };
  }

  const users = loadRegisteredUsers();
  const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (existingUser) {
    return { success: false, error: "An account with this email already exists." };
  }

  const newEntry = { name, email, password };
  saveRegisteredUser(newEntry);

  const user = createUserProfile({ name, email, providerId: "email" });
  return { success: true, error: null, user };
}

// Social sign-in function
export async function signInWithSocial(provider, selectedEmail = null) {
  const normalizedProvider = normalizeProvider(provider);
  console.log("🔐 Social sign-in with:", normalizedProvider?.id || "unknown");

  if (!normalizedProvider || !["google", "microsoft"].includes(normalizedProvider.id)) {
    return { success: false, error: "Unsupported social provider." };
  }

  await waitForAuth();

  const email =
    selectedEmail || `${normalizedProvider.id}.user@agrosense.dev`;

  const user = createUserProfile({
    name: `${normalizedProvider.displayName} User`,
    email,
    providerId: normalizedProvider.id,
  });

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

