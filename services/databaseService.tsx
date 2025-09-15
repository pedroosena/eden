import { supabase } from "../src/lib/supabase";

export const getTrails = async () => {
  try {
    const { data: trailsData, error: trailsError } = await supabase
      .from('trails')
      .select('*');

    if (trailsError) throw trailsError;

    const { data: plantsData, error: plantsError } = await supabase
      .from('plants')
      .select('id, common_name');

    if (plantsError) throw plantsError;

    return trailsData.map(trail => {
      const plant = plantsData.find(p => p.id === trail.plant_id);
      return {
        id: trail.id,
        name: plant?.common_name || 'Sem planta',
        subtitle: `Etapa ${trail.step}`,
        progress: (trail.step / 5) * 100, 
      };
    });

  } catch (error: any) {
    console.error("Erro ao buscar trilhas:", error.message);
    return [];
  }
};

export const getPlants = async () => {
  try {
    const { data, error } = await supabase
      .from('plants')
      .select('id, common_name, scientific_name')
      .eq('medicinal', true);

    if (error) throw error;

    return data.map(item => ({
      id: item.id,
      name: item.common_name,
      subtitle: item.scientific_name,
    }));

  } catch (error: any) {
    console.error("Erro ao buscar plantas medicinais:", error.message);
    return [];
  }
};

export const getArticles = async (userId?: string) => {
  try {
    // Busca artigos
    const { data: articles, error: articlesError } = await supabase
      .from("articles")
      .select('*');

    if (articlesError) {
      console.error("Erro ao buscar articles:", articlesError.message);
    }

    // Busca tutoriais
    const { data: tutorials, error: tutorialsError } = await supabase
      .from("recipes_tutorials")
      .select("*");
    
    if (tutorialsError) {
      console.error("Erro ao buscar recipes_tutorials:", tutorialsError.message);
    }

    // Junta os dois arrays (garantindo que não sejam null)
    const allData = [...(articles || []), ...(tutorials || [])];

    let progress: { article_id: string; progress_percentage: number }[] = [];
    if (userId) {
      const { data: progressData, error: progressError } = await supabase
        .from("user_article_progress")
        .select("article_id, progress_percentage")
        .eq("user_id", userId);

      if (progressError) {
        console.error("Erro ao buscar progresso do usuário:", progressError.message);
      }

      progress = progressData || [];
    }

    return allData.map(article => {
      const userProgress = progress.find(p => p.article_id === article.id);
      return {
        ...article,
        progress: userProgress ? userProgress.progress_percentage : 0,
      };
    });

  } catch (error: any) {
    console.error("Erro inesperado ao buscar artigos:", error.message);
    return [];
  }
};

export const getArticlesByGenre = async (genre: string, userId?: string) => {
  try {

    const { data: articles, error: articlesError } = await supabase
      .from("articles")
      .select("*")
      .eq("genre", genre);

    if (articlesError) {
      console.error("Erro ao buscar articles:", articlesError.message);
    }

   
    const { data: tutorials, error: tutorialsError } = await supabase
      .from("recipes_tutorials")
      .select("*")
      .eq("genre", genre);

    if (tutorialsError) {
      console.error("Erro ao buscar recipes_tutorials:", tutorialsError.message);
    }

  
    const allData = [
      ...(articles?.map(a => ({ ...a, type: "article" })) || []),
      ...(tutorials?.map(t => ({ ...t, type: "tutorial" })) || []),
    ];

    let progress: { article_id: string; progress_percentage: number }[] = [];
    if (userId) {
      const { data: progressData, error: progressError } = await supabase
        .from("user_article_progress")
        .select("article_id, progress_percentage")
        .eq("user_id", userId);

      if (progressError) {
        console.error("Erro ao buscar progresso do usuário:", progressError.message);
      }

      progress = progressData || [];
    }

    return allData.map(item => {
      const userProgress = progress.find(p => p.article_id === item.id);
      return {
        ...item,
        progress: userProgress ? userProgress.progress_percentage : 0,
      };
    });

  } catch (error: any) {
    console.error("Erro inesperado ao buscar artigos por gênero:", error.message);
    return [];
  }
};
