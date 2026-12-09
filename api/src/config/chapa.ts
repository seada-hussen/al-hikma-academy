import axios, { AxiosInstance } from "axios";
import { env } from "./env.js";

if (!env.CHAPA_SECRET_KEY || !env.CHAPA_PUBLIC_KEY) {
  console.warn("⚠️ CHAPA_SECRET_KEY or CHAPA_PUBLIC_KEY is not set - Chapa payments will fail.");
}

const chapaClient: AxiosInstance = axios.create({
  baseURL: "https://api.chapa.co/v1",
  headers: {
    Authorization: `Bearer ${env.CHAPA_SECRET_KEY}`,
    "Content-Type": "application/json",
  },
});

export default chapaClient;