// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
        authorize: async (credentials) => {
            const [user] = await db.select().from(users).where(eq(users.email, credentials.email as string));

            if (!user) return null;

            const isPasswordCorrect = await bcrypt.compare(credentials.password as string, user.password);

            if (!isPasswordCorrect) return null;

            // SOLUTION ICI : On retourne l'utilisateur mais on transforme l'ID en string
            return {
                id: user.id.toString(), // On force le nombre en string
                name: user.name,
                email: user.email,
            };
        },
    }),
  ],
});