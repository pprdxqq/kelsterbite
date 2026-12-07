import KelsterbiteApp from "@/components/KelsterbiteApp";import {products} from "@/lib/menu";
export const dynamicParams=false;
export function generateStaticParams(){return ["menu","cart","checkout","order-confirmation","bite-club","about","contact","admin"].map(s=>({slug:[s]})).concat(products.map(p=>({slug:["menu",p.id]})));}
export default async function RoutedPage({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;return <KelsterbiteApp route={"/"+slug.join("/")}/>;}