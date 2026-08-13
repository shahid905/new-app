import { useEffect, useState } from "react"

import axios from "axios"
import ProductsItem from "../../components/product-item/ProductsItem"
export default function Products() {
    const [products, setProducts] = useState([])
    const [loadMoreCount, setLoadMoreCount] = useState(5)
    const getProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products')
                console.log(response.data)
                setProducts(response.data)
            } catch (error) {
                console.log(error)
            }
    }

    useEffect(()=>{
        getProducts()
    },[])
    
  return (
    <>
    <div style={{display:"flex", flexWrap:'wrap', gap:'40px'}}>
    <h1 style={{textAlign: 'left'}}>Products</h1>
    {
        products.slice(0,loadMoreCount).map((product)=>{
            return <ProductsItem key={product.id} product={product} />
        })
    }
    </div>
    <button onClick={()=>setLoadMoreCount(loadMoreCount + 1)} style={{marginTop:'20px', padding:'10px', background:'blue', color:'wheat', border:'none', borderRadius:'5px'}}> Load More </button>
    </>
  )
}
