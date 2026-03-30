// app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/lib/auth"; // Importé de votre fichier auth.ts
export const { GET, POST } = handlers;