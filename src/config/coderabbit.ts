import { env } from "./env";

export const coderabbitConfig = {
  apiBaseUrl: "https://api.coderabbit.ai", // example base URL

  headers: {
    Authorization: `Bearer ${env.CODERABBIT_API_KEY}`,
    "Content-Type": "application/json"
  },

  reviewRules: {
    enforceDocs: true,
    enforceTests: true,
    maxComplexity: 15
  }
};
