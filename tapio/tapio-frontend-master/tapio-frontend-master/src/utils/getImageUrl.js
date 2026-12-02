import { ENV } from "../config/env";

export const getImageUrl = (url) => {
  if (!url) return "/placeholder.png";
  return `${ENV.API_BASE_URL}${url}`;
};



