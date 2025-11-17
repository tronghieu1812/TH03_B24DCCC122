import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { Product, ProductFormData } from '../types';
import { initialProducts } from '../data/initialProducts';

interface ProductState {
  products: Product[];
}

type ProductAction =
  | { type: 'ADD_PRODUCT'; payload: ProductFormData }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number };

const initialState: ProductState = {
  products: initialProducts,
};

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      const newId = Math.max(...state.products.map(p => p.id), 0) + 1;
      const newProduct: Product = {
        id: newId,
        ...action.payload,
      };
      return {
        ...state,
        products: [...state.products, newProduct],
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        ),
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
      };
    default:
      return state;
  }
};

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider = ({ children }: ProductProviderProps) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};