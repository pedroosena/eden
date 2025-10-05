import { supabase } from "../src/lib/supabase";
import { translateText } from "./translateService";

//----------------PLANTA------------------------------
export async function savePlant(data: any) {
  const { data: existingPlant, error: fetchError } = await supabase
    .from("plants")
    .select("id, pt_name, pt_description")
    .eq("id", data.id)
    .maybeSingle();

  console.log("oioioi", existingPlant?.pt_name);

  let ptName = existingPlant?.pt_name;
  let ptDescription = existingPlant?.pt_description;

  //console.log(existingPlant);

  // Traduzir nome se não existir
  if (!existingPlant || !existingPlant.pt_name) {
    const translated = await translateText(
      data.common_name,
      "EN",
      "PT-BR",
      "It is a plant common name"
    );

    ptName = translated[0];
    console.log("Traduzi nome:", ptName);
  }

  // Traduzir descrição se não existir
  if (!existingPlant || !existingPlant.pt_description) {
    const translated = await translateText(
      data.description || "No description available",
      "EN",
      "PT-BR",
      "It is a plant description"
    );

    ptDescription = translated[0]; // pega só a string
    console.log("Traduzi descrição:", ptDescription);
  }

  //console.log(data);

  const { data: plant, error } = await supabase
    .from("plants")
    .upsert({
      id: data.id,
      common_name: data.common_name,
      scientific_name: data.scientific_name[0],
      image_url: data.default_image?.original_url,
      watering_frequency: data.watering,
      watering_benchmark: data.watering_general_benchmark,
      sunlight: data.sunlight,
      pruning_month: data.pruning_month,
      pruning_count: data.pruning_count.amount,
      flowers: data.flowers,
      flowering_season: data.flowering_season,
      soil: data.soil,
      fruits: data.fruits,
      edible_fruit: data.edible_fruit,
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
      pt_name: ptName,
      pt_description: ptDescription,
    })
    .select();

  if (error) {
    console.log("Error saving plant", error.message);
    return null;
  }

  return plant;
}

export async function getPlant(plantId: string) {
  try {
    const { data, error } = await supabase
      .from("plants")
      .select()
      .eq("id", plantId)
      .single();

    if (error) {
      console.log("Erro ao buscar plannnnnnnnnnnnnnnnta", error);
    }

    return data;
  } catch (error) {
    console.log("erro", error);
  }
}

export async function saveSuggestedPlant(userId, plantsId) {
  const { data, error } = await supabase
    .from("suggested_plants")
    .upsert(
      [
        {
          user_id: userId,
          plants_id: plantsId,
        },
      ],
      { onConflict: "user_id" } 
    )
    .select();

  if (error) {
    console.error("Erro ao salvar sugestão:", error);
    return null;
  }

  return data;
}

export async function getSuggestedPlants(userId) {
  try {
    const { data, error } = await supabase
      .from("suggested_plants")
      .select()
      .eq("user_id", userId)
   

    if (error) {
      return { success: false, msg: error.message };
    }


    if (data.length > 0) return data[0];
    else return data
    
  } catch (error) {
    console.log("erro", error);
    return { success: false, msg: error.message };
  }
}
