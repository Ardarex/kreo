export function getServerSecret(name: "SUPABASE_SERVICE_ROLE_KEY"|"STRIPE_SECRET_KEY"|"STRIPE_WEBHOOK_SECRET") {
  if (typeof window !== "undefined") throw new Error("Server secret cannot be accessed in browser.");
  return process.env[name];
}
