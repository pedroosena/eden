import { supabase } from "../src/lib/supabase";
import { getPlant } from "./plantService";
import { getUserTrails } from "./trailService";

export async function searchTrails(name: string, userId) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select(
        `
        *,
        plants!inner (
          id,
          pt_name
        )
      `
      )
      .eq("user_id", userId)
      .eq("sustainable", false)
      .ilike("plants.pt_name", `%${name}%`);

    if (error) {
      console.log("Erro ao procurar trilhas:", error);
      return [];
    }

    return data;
  } catch (error) {
    console.log("erro", error);
  }
}

export async function searchSustainableTrails(name: string, userId) {
  try {
    const { data, error } = await supabase
      .from("trails")
      .select(
        `
        *,
        plants!inner (
          id,
          pt_name
        )
      `
      )
      .eq("user_id", userId)
      .eq("sustainable", true)
      .ilike("plants.pt_name", `%${name}%`);

    if (error) {
      console.log("Erro ao procurar trilhas sustentaveis:", error);
      return [];
    }

    return data;
  } catch (error) {
    console.log("erro", error);
  }
}

export async function searchArticles(name: string) {
  try {
    let result: any[] = [];


    //buscando artigos
    const { data: articles, error: errorArticles } = await supabase
      .from("articles")
      .select()
      .ilike("title", `%${name}%`)
      .ilike("subtitle", `%${name}%`);

    if (errorArticles) {
      console.log("Erro ao procurar artigos:", errorArticles);
    } else if (articles) {
      result = [...result, ...articles];
    }

    //buscando receitas e tutoriais
    const { data: recipes, error: errorRecipes } = await supabase
      .from("recipes_tutorials")
      .select()
      .ilike("title", `%${name}%`)
      .ilike("subtitle", `%${name}%`);

    if (errorRecipes) {
      console.log("Erro ao procurar receitas:", errorArticles);
    } else if (articles) {
      result = [...result, ...recipes];
    }


    return result;
  } catch (error) {
    console.log("erro", error);
    return [];
  }
}
