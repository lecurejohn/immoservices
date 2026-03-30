import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['10.10.10.29', 'localhost:3000'],
    },
  },
  // On laisse devIndicators vide ou on le supprime s'il cause une erreur, 
  // car Next.js 15 gère cela différemment.
  devIndicators: {
    // Si tu veux juste changer la position au lieu de désactiver :
    // position: "bottom-right", 
  },
};

export default nextConfig;