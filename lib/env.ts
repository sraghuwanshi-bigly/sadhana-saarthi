function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  supabase: {
    url: () => requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: () => requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    serviceRoleKey: () => requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
  },
  openai: {
    apiKey: () => requireEnv("OPENAI_API_KEY"),
  },
  razorpay: {
    keyId: () => requireEnv("RAZORPAY_KEY_ID"),
    keySecret: () => requireEnv("RAZORPAY_KEY_SECRET"),
    publicKeyId: () => requireEnv("NEXT_PUBLIC_RAZORPAY_KEY_ID"),
  },
  app: {
    url: () => requireEnv("NEXT_PUBLIC_APP_URL"),
  },
} as const;
