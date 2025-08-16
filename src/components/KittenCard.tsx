import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Calendar, Award } from "lucide-react";
import { useState } from "react";
import type { Kitten } from "@/pages/Index";

interface KittenCardProps {
  kitten: Kitten;
  onAddToCart: (kitten: Kitten) => void;
}

export const KittenCard = ({ kitten, onAddToCart }: KittenCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  console.log("Renderizando tarjeta para gatito:", kitten.name);

  const handleAddToCart = async () => {
    console.log("Agregando", kitten.name, "al carrito");
    setIsAdding(true);
    
    // Simulamos un pequeño delay para mejor UX
    setTimeout(() => {
      onAddToCart(kitten);
      setIsAdding(false);
    }, 300);
  };

  const toggleFavorite = () => {
    console.log("Cambiando estado de favorito para:", kitten.name);
    setIsFavorite(!isFavorite);
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
      <div className="relative">
        <img
          src={kitten.image}
          alt={kitten.name}
          className="w-full h-48 object-cover"
        />
        <Button
          variant="ghost"
          size="sm"
          className={`absolute top-2 right-2 p-2 rounded-full ${
            isFavorite ? 'bg-red-100 text-red-500' : 'bg-white/80 text-gray-600'
          } hover:bg-red-100 hover:text-red-500`}
          onClick={toggleFavorite}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>
        
        <div className="absolute bottom-2 left-2">
          <Badge variant="secondary" className="bg-white/90 text-gray-800">
            <Award className="w-3 h-3 mr-1" />
            {kitten.breed}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold text-gray-800">
            {kitten.name}
          </CardTitle>
          <div className="text-right">
            <div className="text-2xl font-bold text-purple-600">
              ${kitten.price}
            </div>
            <div className="text-sm text-gray-500">USD</div>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm">
          <Calendar className="w-4 h-4 mr-1" />
          {kitten.age}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {kitten.description}
        </p>
        
        <div className="flex flex-wrap gap-1">
          {kitten.personality.map((trait, index) => (
            <Badge
              key={index}
              variant="outline"
              className="text-xs bg-purple-50 text-purple-700 border-purple-200"
            >
              {trait}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
        >
          {isAdding ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Agregando...
            </div>
          ) : (
            <div className="flex items-center">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Adoptar Gatito
            </div>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};