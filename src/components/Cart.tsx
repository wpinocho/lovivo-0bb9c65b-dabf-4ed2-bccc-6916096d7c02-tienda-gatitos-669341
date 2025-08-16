import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, ShoppingBag, CreditCard } from "lucide-react";
import { useState } from "react";
import type { CartItem } from "@/pages/Index";
import { useToast } from "@/hooks/use-toast";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (kittenId: number) => void;
  onUpdateQuantity: (kittenId: number, quantity: number) => void;
  totalPrice: number;
}

export const Cart = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQuantity,
  totalPrice
}: CartProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  console.log("Renderizando carrito con", items.length, "items");
  console.log("Total del carrito: $", totalPrice);

  const handleCheckout = async () => {
    console.log("Iniciando proceso de checkout");
    setIsProcessing(true);
    
    // Simulamos el proceso de pago
    setTimeout(() => {
      toast({
        title: "¡Adopción exitosa! 🎉",
        description: `Has adoptado ${items.length} gatito${items.length > 1 ? 's' : ''} adorable${items.length > 1 ? 's' : ''}. ¡Serán muy felices contigo!`,
      });
      
      // Limpiar carrito después del checkout
      items.forEach(item => onRemoveItem(item.id));
      setIsProcessing(false);
      onClose();
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Tu Carrito
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🐱</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Tu carrito está vacío
            </h3>
            <p className="text-gray-600 mb-4">
              ¡Agrega algunos gatitos adorables para adoptar!
            </p>
            <Button onClick={onClose} className="bg-purple-600 hover:bg-purple-700">
              Continuar Comprando
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Tu Carrito de Adopción ({items.length} gatito{items.length > 1 ? 's' : ''})
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.breed}</p>
                <div className="flex items-center space-x-1 mt-1">
                  {item.personality.slice(0, 2).map((trait, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                
                <span className="w-8 text-center font-semibold">
                  {item.quantity}
                </span>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </div>

              <div className="text-right">
                <div className="font-semibold text-purple-600">
                  ${item.price * item.quantity}
                </div>
                <div className="text-xs text-gray-500">
                  ${item.price} c/u
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveItem(item.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 mt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-purple-600">
              ${totalPrice}
            </span>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Continuar Comprando
            </Button>
            
            <Button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {isProcessing ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Procesando...
                </div>
              ) : (
                <div className="flex items-center">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Finalizar Adopción
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};