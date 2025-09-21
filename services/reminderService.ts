import { supabase } from "../src/lib/supabase";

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

export async function getReminders() {
  try {
    const { data, error } = await supabase
      .from("reminders")
      .select()
      .order("date", { ascending: true });

    if (error) {
      return console.log("Erro ao buscar lembretes", error);
    }

    return data;
  } catch (error) {
    console.log("erro", error);
    return { success: false, msg: error.message };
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