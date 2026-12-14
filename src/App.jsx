// import { useProducts } from "@/context/ProductContext";
// import { formatPrice } from "@/utils/formatPrice";

// // Header le products direct context bata linchha
// function Header() {
//   const { products, categories } = useProducts();
//   return (
//     <h1>
//       ShopNepal 🛍️ {products.length} products, {categories.length} categories
//     </h1>
//   );
// }

// // ProductList le pani direct linchha. Kasaile props pass gareko chhaina!
// function ProductList() {
//   const { products } = useProducts();
//   return products.map((p) => (
//     <div key={p.id} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
//       <img src={p.image} alt={p.title} width={50} />
//       <div>
//         <strong>{p.title}</strong>
//         <p>{formatPrice(p.price)}</p>
//       </div>
//     </div>
//   ));
// }

// export default function App() {
//   const { loading, error } = useProducts();

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error}</p>;

//   return (
//     <div style={{ padding: 20 }}>
//       <Header />
//       <ProductList />
//     </div>
//   );
// }

import AppRoutes from "@/routes/AppRoutes";

export default function App() {
  return <AppRoutes />;
}