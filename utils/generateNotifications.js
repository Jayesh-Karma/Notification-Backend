export function generateNotifications(count) {
  return Array.from({ length: count }, (_, i) => ({
    title: `Notification ${i + 1}`,
    message: `This is notification message ${i + 1}`,
    timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    isRead: Math.random() > 0.7,
    userId: "user123",
  }));
}