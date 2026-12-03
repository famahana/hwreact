export type Product = {
    id: number;
    title: string;
    price: number;
    emoji: string;
};

export type RootStackParamList = {
    Home: undefined;
    Product: { product: Product };
    Bag: undefined;
};

export const PRODUCTS: Product[] = [
    { id: 1, title: 'Classic Denim Jacket', price: 110, emoji: '🧥' },
    { id: 2, title: 'Linen Sundress', price: 128, emoji: '👗' },
    { id: 3, title: 'Minimalist Sneakers', price: 160, emoji: '👟' },
    { id: 4, title: 'Striped Shirt', price: 130, emoji: '👕' },
];
