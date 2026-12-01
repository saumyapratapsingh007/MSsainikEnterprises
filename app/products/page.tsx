import Link from 'next/link';
import { productService } from '@/services/productService';
import { ProductCardBase } from '@/components/products';
import { CartPanel } from '@/components/ecommerce/CartPanel';
export default async function Catalog() { const products = await productService.listProducts(); return <main className="p-6 md:p-12"><header className="flex justify-between"><Link href="/">MS SAINIK MASALE</Link><CartPanel /></header><h1 className="my-12 font-serif text-6xl">Explore our catalog</h1><p className="mb-8">Choose your packs. Shipping and availability will be confirmed by our team on WhatsApp.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map(product => <ProductCardBase key={product.id} product={product} />)}</div></main>; }
