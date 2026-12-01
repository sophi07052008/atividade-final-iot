import axios from "axios";

const api = axios.create({
  baseURL: `https://io.adafruit.com/api/v2/${process.env.EXPO_PUBLIC_ADAFRUIT_USER}/feeds/`,
  timeout: 10000,
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
    "X-AIO-Key": process.env.EXPO_PUBLIC_ADAFRUIT_KEY,
  },
});

const adafruitApi = {
  // Publica o novo estado do LED
  toggleLED: (stateLED) => api.post("estadoled/data", stateLED),

  // Consulta o último estado do LED
  getLED: () => api.get("estadoled/data/last"),

  // Consulta a última leitura do LDR
  getLuminosidade: () => api.get("luminosidade/data/last"),

  // Desafio final: modo automático e limite de luz
  toggleModo: (modo) => api.post("modoautomatico/data", modo),
  getModo: () => api.get("modoautomatico/data/last"),
  getLimite: () => api.get("limiteluz/data/last"),
};

export default adafruitApi;
