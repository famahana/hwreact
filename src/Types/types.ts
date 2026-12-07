export type Product = {
    id: number;
    title: string;
    price: number;
    emoji: string;
};

export type Category = {
    id: number;
    name: string;
    image: string;
};

export type RootStackParamList = {
    Drawer: undefined;
    Product: { product: Product };
};

export const PRODUCTS: Product[] = [
    { id: 1, title: 'Classic Denim Jacket', price: 110, emoji: '🧥' },
    { id: 2, title: 'Linen Sundress', price: 128, emoji: '👗' },
    { id: 3, title: 'Minimalist Sneakers', price: 160, emoji: '👟' },
    { id: 4, title: 'Striped Shirt', price: 130, emoji: '👕' },
    { id: 5, title: 'Dark Sweater', price: 95, emoji: '🧶' },
    { id: 6, title: 'Summer Hat', price: 40, emoji: '👒' },
];
