"use client";

import { getUserCart } from "@/CartActions/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

/* ================== Types ================== */

interface CartProduct {
  count: number;
}

interface CartResponse {
  status: string;
  data: {
    products: CartProduct[];
  };
}

interface CartContextType {
  numberOfItems: number;
  setNumberOfItems: React.Dispatch<React.SetStateAction<number>>;
}

/* ================== Context ================== */

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

/* ================== Provider ================== */

interface CartContextProviderProps {
  children: ReactNode;
}

export function CartContextProvider({
  children,
}: CartContextProviderProps) {
  const [numberOfItems, setNumberOfItems] = useState<number>(0);

  async function getLoggedUserCart(): Promise<void> {
    
      const res: CartResponse = await getUserCart();

      if (res.status === "success") {
        const sum = res.data.products.reduce(
          (acc, product) => acc + product.count,
          0
        );

        setNumberOfItems(sum);
      }else{
        console.log(res);
        
      }
    
  }

  useEffect(() => {
    function flag(){
      getLoggedUserCart();
    }
    flag()
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItems, setNumberOfItems }}>
      {children}
    </CartContext.Provider>
  );
}
