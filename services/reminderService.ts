import { supabase } from "../src/lib/supabase";
import {
  cancelScheduledNotification,
  scheduleReminderNotification,
} from "./notificationService";
import { getPlant } from "./plantService";

const monthMap: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
};

export async function createReminder(userId, trailId, plantId, date, type) {
  const plant = await getPlant(plantId);

  //convertendo de timestamp pra date
  const originalDate = new Date(date);
  const notificationDate = new Date(originalDate.getTime());

  const randomMinute = Math.floor(Math.random() * 60);

  //mudando o horario da notificação para 12h sempre
  notificationDate.setHours(17);
  notificationDate.setMinutes(randomMinute);
  notificationDate.setSeconds(0);

  const notificationId = await scheduleReminderNotification(
    notificationDate,
    plant?.pt_name,
    type
  );

  const { error } = await supabase.from("reminders").insert({
    user_id: userId,
    trail_id: trailId,
    date: date,
    type: type,
    plant_id: plantId,
    notification_id: notificationId,
  });

  if (error) {
    if (notificationId) {
      await cancelScheduledNotification(notificationId);
    }
    return console.log("Erro ao criar lembrete", error);
  }
}

export async function createPruningReminders(
  userId,
  trailId,
  plantId,
  pruningMonths: string[]
) {
  const year = new Date().getFullYear();

  for (const monthName of pruningMonths) {
    const month = monthMap[monthName];
    if (!month) continue;

    // cria a data no 1 dia do mês
    const date = new Date(year, month - 1, 1).toISOString();

    await createReminder(userId, trailId, plantId, date, "pruning");
  }
}

export async function getReminders() {
  try {
    const { data, error } = await supabase
      .from("reminders")
      .select()
      .order("date", { ascending: true });

    if (error) {
      console.log("Erro ao buscar lembretes", error);
      return [];
    }

    const now = new Date();
    const currentMonthName = now.toLocaleString("en-US", { month: "long" });
    const currentMonth = now.getMonth(); // número do mês (0–11)

    const filteredReminders = [];

    for (let reminder of data) {
      if (reminder.type === "pruning") {
        const plant = await getPlant(reminder.plant_id);
        if (!plant?.pruning_month) continue;

        const pruningMonths = Array.isArray(plant.pruning_month)
          ? plant.pruning_month
          : JSON.parse(plant.pruning_month);

        // se a planta é podável neste mês
        if (pruningMonths.includes(currentMonthName)) {
          const reminderDate = new Date(reminder.date);

          // se o lembrete é neste mês e ano
          if (reminderDate.getMonth() === currentMonth) {
            filteredReminders.push(reminder);
          }
        }
      } else {
        filteredReminders.push(reminder);
      }
    }

    return filteredReminders;
  } catch (error) {
    console.log("erro", error);
    return [];
  }
}

async function getNotificationId(reminderId: string) {
  const { data, error } = await supabase
    .from("reminders")
    .select("notification_id")
    .eq("id", reminderId)
    .single();

  if (error) {
    console.error("Erro ao buscar notification_id:", error);
    return null;
  }
  return data.notification_id;
}

export async function deleteReminder(reminderId) {
  //cancela a notificação agendada
  const notificationId = await getNotificationId(reminderId);
  if (notificationId) {
    await cancelScheduledNotification(notificationId);
  }

  //apagando do supabase
  const { error } = await supabase
    .from("reminders")
    .delete()
    .eq("id", reminderId);

  if (error) {
    console.error("Erro ao deletar lembrete:", error);
  }
}

export async function deleteRemindersByTrailId(trailId) {
  const { data: reminders, error: fetchError } = await supabase
    .from("reminders")
    .select("notification_id")
    .eq("trail_id", trailId);

  if (fetchError) {
    console.error("Erro ao buscar lembretes para exclusão:", fetchError);
    await supabase.from("reminders").delete().eq("trail_id", trailId);
    return;
  }

  //cancelando as notificações
  for (const reminder of reminders) {
    if (reminder.notification_id) {
      await cancelScheduledNotification(reminder.notification_id);
    }
  }

  const { error } = await supabase
    .from("reminders")
    .delete()
    .eq("trail_id", trailId);

  if (error) {
    console.log("Erro ao deletar lembretes:", error);

    return false;
  }
  return true;
}
