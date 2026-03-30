// app/page.tsx
import { auth, signOut } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth(); // côté serveur

  // Si non connecté, redirige vers la page login
  if (!session?.user) {
    redirect("/immo/login");
  }

  // Utilisateur connecté → page d'accueil avec bouton déconnexion
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Bienvenue, {session.user.name} !</h1>
      <p className="text-gray-600">Votre email : {session.user.email}</p>

      <form
        action={async () => {
          "use server";
          await signOut(); // supprime la session côté serveur
        }}
      >
        <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
          Se déconnecter
        </button>
      </form>
    </div>
  );
}