import { supabase } from "../src/lib/supabase";


//----------------PLANTA------------------------------
export async function savePlant(data) {
  const { data: plant, error } = await supabase
    .from("plants")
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

  if (error) {
    console.log("Error saving plant", error.message);
    return null;
  }

  return plant;
}

export async function getPlant(plantId) {
  try {
    const { data, error } = await supabase
      .from("plants")
      .select()
      .eq("id", plantId)
      .single();

    if (error) {
      console.log("Erro ao buscar planta", error);
    }

    return data;
  } catch (error) {
    console.log("erro", error);
  }
}




//----------------TRILHAS------------------------------

export async function createTrail(userId, plantData, step) {
  // Espera pela inserção da planta antes de prosseguir
  const plant = await savePlant(plantData);

  if (!plant) {
    return;
  }

  const { data, error } = await supabase
    .from("trails")
    .insert({
      user_id: userId,
      plant_id: plantData.id,
      step: step,
    })
    .select()
    .single();

  if (error) {
    console.log("Error creating trail", error.message);
  }

  return data;
}

export async function updateTrailStep(trailId, step) {
  const { error } = await supabase
    .from("trails")
    .update({
      step: step
    })
    .eq("id", trailId);

  if (error) {
    console.log("Erro ao atualizar trilha", error.message);
  }
}

export async function finishTrail(trailId, choices) {
  const { error } = await supabase
    .from("trails")
    .update({
      planting_type: choices.plantingType,
      location: choices.location,
      finished: true,
      last_watering: null, //arrumar
      next_watering: null, //arrumar
      next_prun: null, // arrumar
    })
    .eq("id", trailId);

  if (error) {
    console.log("Erro ao finalizar trilha", error.message);
  }
}

export async function getUserTrails(userId) {
  try {
    const { data, error } = await supabase
      .from("trails")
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

export async function getTrail(trailId) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select()
      .eq("id", trailId)
      .single();

    if (error) {
      return  { msg: `Erro ao buscar trilha: ", ${error.message}` };
    }

    return data;
  } catch (error) {
    console.log("erro", error);
    return  { msg: `Erro ao buscar trilha: ", ${error.message}` };
  }
}

