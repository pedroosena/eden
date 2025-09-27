import { supabase } from "../src/lib/supabase";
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
  const { error } = await supabase.from("reminders").insert({
    user_id: userId,
    trail_id: trailId,
    date: date,
    type: type,
    plant_id: plantId,
  });

  if (error) {
    return console.log("Erro ao criar lembrete", error);
  }
}

export async function createPruningReminders(userId, trailId, plantId, pruningMonths: string[]) {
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
          if ( reminderDate.getMonth() === currentMonth ) {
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


export async function deleteReminder(reminderId) {
  await supabase.from("reminders").delete().eq("id", reminderId);
}


export async function deleteRemindersByTrailId(trailId) {
  const { error } = await supabase
    .from('reminders')
    .delete()
    .eq('trail_id', trailId);

  if (error) {
    console.log("Erro ao deletar lembretes:", error);

    return false;
  }
  return true;
}