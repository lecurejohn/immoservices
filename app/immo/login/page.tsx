"use client";

import { loginUser } from "@/lib/actions";
import { useState, FormEvent } from "react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await loginUser(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans antialiased text-slate-900">
      {/* Panneau Gauche : Image immersive */}
      <div className="hidden lg:block lg:w-[55%] relative">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-slate-900/40" />
        </div>
        
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-16 text-white">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-white rounded-sm" />
            <span className="text-xl font-medium tracking-tight">Immo Services</span>
          </div>
          
          <div className="max-w-md space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] uppercase tracking-widest font-semibold">Portail Administratif</span>
            </div>
            <h1 className="text-4xl font-light leading-snug">
              L excellence immobilière <br /> 
              <span className="font-semibold text-white/90">au bout des doigts.</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Panneau Droite : Formulaire Minimaliste */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-sm space-y-10">
          
          <div className="space-y-2">
            <button className="text-xs text-slate-400 hover:text-emerald-700 transition-colors flex items-center gap-1 group">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Retour au site
            </button>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-800">Espace Administrateur</h2>
            <p className="text-sm text-slate-500 font-light">
              Gérez votre catalogue en toute sérénité.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-100 rounded">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Adresse email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="admin@immoservices.tg"
                  className="w-full px-0 py-2 bg-transparent border-b border-slate-200 text-sm focus:border-emerald-700 outline-none transition-all placeholder:text-slate-300"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Mot de passe</label>
                <input
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-0 py-2 bg-transparent border-b border-slate-200 text-sm focus:border-emerald-700 outline-none transition-all placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-300 text-emerald-800 focus:ring-emerald-800" />
                <span className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">Rester connecté</span>
              </label>
              <a href="#" className="text-xs font-medium text-emerald-800 hover:text-emerald-600">
                Oubli ?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-emerald-800 text-white text-sm font-medium py-3 rounded-md shadow-sm transition-all duration-300 disabled:bg-slate-200 active:scale-[0.99]"
            >
              {loading ? "Vérification..." : "Se connecter"}
            </button>

            <div className="pt-8 text-center border-t border-slate-50">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                © 2026 Immo Services
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}