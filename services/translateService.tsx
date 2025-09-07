import { deepL, deepLKey } from "./api";

export async function translateText(texts, sourceLang, targetLang, context = "") {
  try {
    const params = new URLSearchParams();
    params.append("auth_key", deepLKey);
    params.append("target_lang", targetLang);
    params.append("source_lang", sourceLang);
    context != "" && params.append("context", sourceLang);

    // Se for string única
    if (!Array.isArray(texts)) {
      params.append("text", texts);
    } else {
      // Se for array, adiciona várias vezes
      texts.forEach((t) => params.append("text", t));
    }

    const response = await deepL.post("/v2/translate", params, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    return response.data.translations.map((t) => t.text);
  } catch (err) {
    console.log("Erro ao traduzir:", err.response?.data || err.message);
    return Array.isArray(texts) ? texts : [texts];
  }
}
