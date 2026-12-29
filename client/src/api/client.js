const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
  throw new Error(
    "VITE_API_URL is missing. Please check your client/.env file."
  );
}

export async function apiGet(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}

export function getHealth() {
  return apiGet("/health");
}
export function getVersion() {
  return apiGet("/version");
}
console.log("API URL:", BASE_URL);