
function getEnv(key: string, fallback: string): string {
    return import.meta.env[key] || fallback;
}

export const env = {
    appName: getEnv("VITE_APP_NAME", "FlexJob"),
    apiUrl: getEnv(
        "VITE_API_URL",
        "http://localhost:3000/api",
    ),
} as const;
