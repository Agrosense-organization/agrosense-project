import { getCurrentUser } from "../firebase";

const NOTIFICATIONS_KEY = "agrosense_sent_alerts";

export function getNotificationSettings(user) {
  return user?.notificationSettings || {
    emailAlerts: true,
    smsAlerts: true,
    criticalOnly: false,
  };
}

export function getAlertRecipient() {
  const user = getCurrentUser();
  if (!user) return null;

  return {
    name: user.name,
    phone: user.phone,
    email: user.email,
    settings: getNotificationSettings(user),
  };
}

function getSentAlertIds() {
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function markAlertSent(alertId) {
  const sent = getSentAlertIds();
  if (!sent.includes(alertId)) {
    sent.push(alertId);
    window.localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(sent));
  }
}

export function wasAlertSent(alertId) {
  return getSentAlertIds().includes(alertId);
}

export function shouldNotify(alertType, settings) {
  if (!settings.smsAlerts && !settings.emailAlerts) return false;
  if (settings.criticalOnly && alertType !== "critical") return false;
  return true;
}

export async function dispatchAlertNotification({ alertId, alertType, title, message, sendAlertNotification }) {
  const recipient = getAlertRecipient();
  if (!recipient || !shouldNotify(alertType, recipient.settings)) {
    return null;
  }

  if (alertId && wasAlertSent(alertId)) {
    return null;
  }

  const result = await sendAlertNotification({
    name: recipient.name,
    phone: recipient.phone,
    email: recipient.email,
    alertType,
    message: `${title}: ${message}`,
  });

  if (alertId) {
    markAlertSent(alertId);
  }

  return result;
}
