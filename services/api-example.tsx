import axios from "axios";

// API keys
export const perenualKey = "SUA_CHAVE_PERENUAL";
export const deepLKey = "SUA_CHAVE_DEEPL";

const perenual = axios.create({
  baseURL: "https://perenual.com/api/",
});

export const deepL = axios.create({
  baseURL: "https://api-free.deepl.com/",
});

export default perenual;
