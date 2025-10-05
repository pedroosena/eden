import * as Notifications from "expo-notifications";

export async function scheduleReminderNotification(date: Date, plantName: string, type: string) {
  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Hora de cuidar da sua horta! 🌱" ,
      body: type == "watering" ? `Está na hora de regar ${plantName}!` : `Pode estar na hora de podar ${plantName}`,
      sound: true,
    },
    trigger: date, // dispara nesse dia/hora
  });

  return notificationId;
}

export async function cancelScheduledNotification(notificationId: string) {
  if (notificationId) {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log(`Notificação cancelada com ID: ${notificationId}`);
  }
}