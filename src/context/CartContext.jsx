import React, { createContext, useContext, useState } from 'react';
import { useToast } from './ToastContext';

const CART_KEY = 'fitclub_cart';

function readCartFromStorage() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error('Error loading cart:', e);
        return [];
    }
}

function writeCartToStorage(items) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (e) {
        console.error('Error saving cart:', e);
    }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => readCartFromStorage());
    const { showToast } = useToast();

    function saveItems(nextItems) {
        setItems(nextItems);
        writeCartToStorage(nextItems);
    }

    function addItem(product) {
        const current = [...items];
        const existingIndex = current.findIndex((item) => item.id === product.id);

        if (existingIndex > -1) {
            current[existingIndex] = {
                ...current[existingIndex],
                quantity: (current[existingIndex].quantity || 1) + (product.quantity || 1)
            };
        } else {
            current.push({
                id: product.id,
                name: product.name,
                category: product.category || 'Supplements',
                price: Number(product.price),
                image: product.image,
                size: product.size || '',
                quantity: product.quantity || 1
            });
        }

        saveItems(current);
        showToast(`Added "${product.name}" to cart!`);
    }

    function incrementItem(id) {
        const next = items.map((item) =>
            item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
        saveItems(next);
    }

    function decrementItem(id) {
        const target = items.find((item) => item.id === id);
        if (!target) return;

        if ((target.quantity || 1) > 1) {
            const next = items.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            );
            saveItems(next);
        } else {
            const next = items.filter((item) => item.id !== id);
            saveItems(next);
            showToast('Removed item from cart');
        }
    }

    function removeItem(id) {
        const removed = items.find((item) => item.id === id);
        const next = items.filter((item) => item.id !== id);
        saveItems(next);
        if (removed) {
            showToast(`Removed "${removed.name}" from cart`);
        }
    }

    function clearCart(silent = false) {
        saveItems([]);
        if (!silent) {
            showToast('Cart cleared');
        }
    }

    const totalCount = items.reduce((total, item) => total + (item.quantity || 1), 0);
    const subtotal = items.reduce(
        (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                totalCount,
                subtotal,
                addItem,
                incrementItem,
                decrementItem,
                removeItem,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error('useCart must be used inside CartProvider');
    }
    return ctx;
}
