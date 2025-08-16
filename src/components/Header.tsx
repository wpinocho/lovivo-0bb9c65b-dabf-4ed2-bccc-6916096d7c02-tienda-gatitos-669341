import { Heart, Star } from "lucide-react";

export const Header = () => {
  console.log("Renderizando Header de la tienda de gatitos");
  
  return (
    <header className="bg-white shadow-md border-b-4 border-purple-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🐾</div>
            <div>
              <h1 className="text-2xl font-bold text-purple-800">
                Gatitos Felices
              </h1>
              <p className="text-sm text-gray-600">
                Tu tienda de confianza desde 2020
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1 text-yellow-500">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <span className="text-gray-600 ml-2">5.0 (1,234 reseñas)</span>
            </div>
            
            <div className="flex items-center space-x-1 text-red-500">
              <Heart className="w-5 h-5" />
              <span className="text-gray-600">Adopción responsable</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};