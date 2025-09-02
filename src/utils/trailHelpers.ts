<<<<<<< HEAD
=======
import { createReminder, deleteReminder } from "../../services/reminderService";
import { getTrail, updateTrail } from "../../services/trailService";

>>>>>>> main
export function convertWateringBenchmark(value): number | null{
    
  console.log(value)
  if (!value) return null;


  if (Array.isArray(value)) {
    return Math.round((value[0] + value[1]) / 2);
  }

  const cleaned = value.replace(/"/g, "");
  const [min, max] = cleaned.split("-").map(Number);

  if (!max) return min;

  return Math.round((min + max) / 2);
<<<<<<< HEAD
=======
}


export async function updateWatering(trailId, reminderId = null) {

  const now = new Date();
  const trail = await getTrail(trailId);


  const nextWatering = new Date(now);
  nextWatering.setDate(now.getDate() + trail?.watering_frequency);

  console.log(nextWatering)

  await updateTrail(trailId, {
    last_watering: new Date().toISOString(),
    next_watering: nextWatering.toISOString(),
  })  

  deleteReminder(reminderId);

  createReminder(trail?.user_id, trailId, trail.plant_id, nextWatering.toISOString(), "watering");

>>>>>>> main
}