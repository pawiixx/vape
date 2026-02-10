export type Product = {
    id: number;
    name: string;
    price: string;
    image: string;
    description: string;
};


export const products: Product[] = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    name: `Produkt #${i + 1}`,
    price: `${10 + i} zł`,
    image: "https://via.placeholder.com/300x200",
    description: "Smak sztos, jakość premium, polecane 🔥",
}));