import { supabase } from "../src/lib/supabase";
import { convertWateringBenchmark } from "../src/utils/trailHelpers";
import perenual, { perenualKey } from "./api";
import { savePlant } from "./plantService";
import {
  createPruningReminders,
  createReminder,
  deleteRemindersByTrailId,
} from "./reminderService";
import { translateText } from "./translateService";

//----------------TRILHAS------------------------------

export async function createTrail(userId, plantData, step) {
  const response = await perenual
    .get(`species-care-guide-list`, {
      params: {
        key: perenualKey,
        species_id: plantData.id,
      },
    })
    .catch((err) => {
      console.log("Erro ao buscar guias da planta", err);
      return;
    });

  console.log(plantData.pt_name, "  ", plantData.id);

  //formatando o resultado dos guias
  const sections = response?.data.data[0].section;
  const mapped = {};

  for (const curr of sections) {
    const translatedDescription = await translateText(curr.description, "EN", "PT-BR");
    mapped[curr.type] = translatedDescription[0];
  }

  const { data, error } = await supabase
    .from("trails")
    .insert({
      user_id: userId,
      plant_id: plantData.id,
      step: step,
      watering_frequency: convertWateringBenchmark(
        plantData?.watering_general_benchmark?.value ||
          plantData?.watering_benchmark.value
      ),
      medicinal: plantData.medicinal,
      care_guides: mapped,
    })
    .select()
    .single();

  if (error) {
    console.log("Error creating trail", error.message);
  }

  //criando os lembretes de poda
  createPruningReminders(
    userId,
    data.id,
    plantData.id,
    plantData.pruning_month
  );

  return data;
}

export async function updateTrail(trailId, params) {
  const { error } = await supabase
    .from("trails")
    .update(params)
    .eq("id", trailId);

  if (error) {
    console.log("Erro ao atualizar trilha", error.message);
  }
}

export async function deleteTrail(id) {
  const remindersDeleted = await deleteRemindersByTrailId(id);

  if (!remindersDeleted) {
    console.log("Erro ao deletar lembretes, cancelando exclusão da trilha ");
    return;
  }

  const { response, error } = await supabase
    .from("trails")
    .delete()
    .eq("id", id);

  if (error) {
    console.log("erro ao deletar trilha", error);
  }
}

export async function finishTrail(trailId, choices) {
  //buscando o id do usuario na trilha para salvar o lembrete
  const trail = await getTrail(trailId);
  console.log;

  const { error } = await supabase
    .from("trails")
    .update({
      planting_type: choices.plantingType,
      location: choices.location,
      created_at: new Date().toISOString(),
      finished: true,
      next_watering: new Date().toISOString(),
      next_prun: null, // arrumar
      sustainable: choices.sustainable ?? false,
    })
    .eq("id", trailId);

  if (error) {
    return console.log("Erro ao finalizar trilha", error.message);
  }

  //criando o lembrete
  createReminder(
    trail?.user_id,
    trailId,
    trail.plant_id,
    new Date().toISOString(),
    "watering"
  );
}

export async function getUserTrails(userId) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select()
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      return { success: false, msg: error.message };
    }

    return data;
  } catch (error) {
    console.log("erro", error);
    return { success: false, msg: error.message };
  }
}

export async function getUserTrailsByGenre(
  userId: string,
  genre: "sustainable" | "medicinal"
) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select()
      .eq("user_id", userId)
      .eq(genre, true) // aqui ele filtra pela coluna dinâmica
      .order("created_at", { ascending: false });

    if (error) {
      return { success: false, msg: error.message };
    }

    return data;
  } catch (error: any) {
    console.log("erro", error);
    return { success: false, msg: error.message };
  }
}

export async function getTrail(trailId) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select()
      .eq("id", trailId)
      .single();

    if (error) {
      return { msg: `Erro ao buscar trilha: ", ${error.message}` };
    }

    return data;
  } catch (error) {
    console.log("erro", error);
    return { msg: `Erro ao buscar trilha: ", ${error.message}` };
  }
}
