import { ProductCard, type IProduct } from "@/components/ProductCard"
import { API_URL } from "@/contants/constants"

export default async function page() {
  const res = await fetch(API_URL, {
    next:{revalidate:300}
  })
    const products = (await res.json()) as IProduct[]
    // console.log(products)
    return <div className="grid grid-cols-2 gap-4">
      {products.map(product =>{
        return(
          <ProductCard key={product.id} {...product} />
        )
      })}
    </div>
}
