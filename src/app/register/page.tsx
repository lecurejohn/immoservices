// src/app/register/page.tsx
import { registerUser } from "@/lib/actions";

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form action={registerUser} className="p-8 border rounded-lg shadow-md w-96 flex flex-col gap-4 bg-white">
        <h1 className="text-2xl font-bold text-center text-gray-800">{"S'inscrire"}</h1>
        
        <input name="name" type="text" placeholder="Nom complet" className="border p-2 rounded" required />
        <input name="email" type="email" placeholder="Email" className="border p-2 rounded" required />
        <input name="password" type="password" placeholder="Mot de passe" className="border p-2 rounded" required />
        
        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
          Créer mon compte
        </button>
      </form>
    </div>
  );
}