import { supabase } from "../src/lib/supabase";
import { convertWateringBenchmark } from "../src/utils/trailHelpers";
import { savePlant } from "./plantService";
import { createReminder } from "./reminderService";

<<<<<<< HEAD
export async function savePlant(data) {
  const { data: plant, error } = await supabase
    .from('plants')
    .upsert({
      id: data.id,
      common_name: data.common_name,
      scientific_name: data.scientific_name[0],
      image_url: data.default_image.original_url,
      watering_frequency: data.watering,
      sunlight: data.sunlight,
      pruning_month: data.pruning_month,
      pruning_count: data.pruning_count.amount,
      flowers: data.flowers,
      flowering_season: data.flowering_season,
      soil: data.soil,
      fruits: data.fruits,
      edible_fruits: data.edible_fruits,
      fruiting_season: data.fruiting_season,
      harvest_season: data.harvest_season,
      harvest_method: data.harvest_method,
      growth_rate: data.growth_rate,
      maintenance: data.maintenance,
      medicinal: data.medicinal,
      poisonous_to_humans: data.poisonous_to_humans,
      poisonous_to_pets: data.poisonous_to_pets,
      indoor: data.indoor,
      description: data.description,
    })
    .select();
=======
>>>>>>> bdc17ab6e84f8427385be70ef3c2287f2511ab95

//----------------TRILHAS------------------------------

export async function createTrail(userId, plantData, step) {
  // Espera pela inserção da planta antes de prosseguir
  const plant = await savePlant(plantData);
  

  if (!plant) {
    return;
  }
  console.log("ASKDJSDKA", plantData?.watering_benchmark);

  const { data, error } = await supabase
    .from("trails")
    .insert({
      user_id: userId,
      plant_id: plantData.id,
      step: step,
      watering_frequency: convertWateringBenchmark(
        plantData?.watering_general_benchmark?.value
      ),
    })
    .select()
    .single();

  if (error) {
    console.log("Error creating trail", error.message);
  }

  return data;
}

<<<<<<< HEAD

export async function getTrails(userId) {
=======
export async function updateTrail(trailId, params) {
  const { error } = await supabase
    .from("trails")
    .update(params)
    .eq("id", trailId);
>>>>>>> bdc17ab6e84f8427385be70ef3c2287f2511ab95

  if (error) {
    console.log("Erro ao atualizar trilha", error.message);
  }
}

export async function finishTrail(trailId, choices) {

  //buscando o id do usuario na trilha para salvar o lembrete
  const trail = await getTrail(trailId);
  console.log

  const { error } = await supabase
    .from("trails")
    .update({
      planting_type: choices.plantingType,
      location: choices.location,
      created_at: new Date().toISOString(),
      finished: true,
      next_watering: new Date().toISOString(), //arrumar
      next_prun: null, // arrumar
    })
    .eq("id", trailId);

  if (error) {
    return console.log("Erro ao finalizar trilha", error.message);
  }

  //criando o lembrete
  createReminder(trail?.user_id, trailId, trail.plant_id, new Date().toISOString(), "watering");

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
<<<<<<< HEAD

export async function saveSuggestedPlant(userId, plantId) {
  const { data, error } = await supabase
    .from("suggested_plants")
    .insert([
      {
        user_id: userId,
        plant_id: plantId,
      },
    ]);

  if (error) {
    console.error("Erro ao salvar planta:", error);
    return null;
  }

  return data;
}

export async function getSuggestedPlants(userId) {
  try {
    const { data, error } = await supabase
      .from("suggested_plants")
      .select()
      .eq("user_id", userId); 

    if (error) {
      return { success: false, msg: error.message };
    }

    return data; 
  } catch (error) {
    console.log("erro", error);
    return { success: false, msg: error.message };
  }
}

export async function getPlantById(plantId: number) {
  try {
    const { data, error } = await supabase
      .from("plants")
      .select()
      .eq("id", plantId) 

    if (error) {
      return { success: false, msg: error.message }
    }

    return data
  } catch (error: any) {
    console.error("Erro ao buscar planta:", error)
    return { success: false, msg: error.message }
  }
}
=======
>>>>>>> bdc17ab6e84f8427385be70ef3c2287f2511ab95
