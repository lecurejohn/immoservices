// app/page.tsx
import { auth, signOut } from "@/lib/auth";

export default async function Home() {
  const session = await auth(); // On récupère la session côté serveur

  if (!session) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl">Vous n&apos;êtes pas connecté</h1>
        <a href="/immo/login" className="text-blue-500 underline">Aller à la page de connexion</a>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Bienvenue, {session.user?.name} !</h1>
      <p className="text-gray-600">Votre email : {session.user?.email}</p>
      
      <form action={async () => {
        "use server";
        await signOut(); // Action de déconnexion
      }}>
        <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
          Se déconnecter
        </button>
      </form>
    </div>
  );
}