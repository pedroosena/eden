// src/services/databaseService.ts

import { supabase } from "../src/lib/supabase"; // Certifique-se de que o caminho está correto

export const getPlants = async () => {
  try {
    const { data, error } = await supabase
      .from('plants')
      .select('common_name, scientific_name')
      .eq('medicinal', true);

    if (error) throw error;
    
    return data.map(item => ({
      name: item.common_name,
      subtitle: item.scientific_name,
    }));

  } catch (error) {
    console.error("Erro ao buscar plantas medicinais: ", error.message);
    return [];
  }
};

// export const getArticles = async (userId: any) => {
//   try {
//     const { data: articles, error: articlesError } = await supabase
//       .from('articles')
//       .select('id, title, subtitle');

//     if (articlesError) throw articlesError;

//     const { data: progress, error: progressError } = await supabase
//       .from('user_article_progress')
//       .select('article_id, progress_percentage')
//       .eq('user_id', userId);

//     if (progressError) {
//       console.error("Erro ao buscar progresso do usuário: ", progressError.message);
//     }
    
//     return articles.map(article => {
//       const userProgress = progress ? progress.find(p => p.article_id === article.id) : null;
//       return {
//         ...article,
//         progress: userProgress ? userProgress.progress_percentage : 0,
//       };
//     });

//   } catch (error) {
//     console.error("Erro ao buscar artigos: ", error.message);
//     return [];
//   }
// };