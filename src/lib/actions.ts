// src/lib/actions.ts
"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth"; 
import { AuthError } from "next-auth";

// Fonction d'inscription
export async function registerUser(formData: FormData): Promise<void> {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        await db.insert(users).values({
            name,
            email,
            password: hashedPassword,
        });
    } catch (error) {
        console.error("Erreur d'inscription:", error);
        return; 
    }

    redirect("/immo/login");
}

// Fonction de connexion
export async function loginUser(formData: FormData) {
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: true,
            redirectTo: "/", 
        });
    } catch (error) {
        // Gérer les erreurs sans 'any'
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Email ou mot de passe incorrect" };
                default:
                    return { error: "Une erreur d'authentification est survenue" };
            }
        }

        // Vérification manuelle de la redirection (pour éviter l'import isRedirectError)
        // Next.js jette une erreur qui contient le message 'NEXT_REDIRECT'
        if (error instanceof Error && error.message === "NEXT_REDIRECT") {
            throw error;
        }

        // Si ce n'est pas une redirection, on relance l'erreur pour que Next.js la gère
        // ou on la traite comme une erreur inconnue
        throw error;
    }
}