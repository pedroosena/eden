import axios from "axios";

//sk-hqCv68ac0b63f386811935
//sk-mB9y68a8242f94ae211974
export const perenualKey = "sk-hqCv68ac0b63f386811935";
export const deepLKey = "2fc3d6a3-b3d5-41e9-ac7b-fe20d3624757:fx";

const perenual = axios.create({
  baseURL: "https://perenual.com/api/",
});

export const deepL = axios.create({
  baseURL: "https://api-free.deepl.com/",
});



export default perenual;
