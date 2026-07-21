export function getLeadEngineConfig() {
  const baseUrl = process.env.LEADENGINE_API_BASE_URL;
  const apiKey = process.env.LEADENGINE_API_KEY;
  if (!baseUrl || !apiKey) return null;
  return { baseUrl: baseUrl.replace(/\/$/, ""), apiKey };
}