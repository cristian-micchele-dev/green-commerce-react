import { useState, useEffect, useContext } from "react"
import { Context } from "../../Context/Context"
import "./Products.css"

const Products = () => {
    const [products, setProducts] = useState([])
    const {buyProducts} = useContext(Context) /* Trae la informacion de context*/

    useEffect(() => {
        fetch("data.json")
        .then(res => res.json())
        .then(data => setProducts(data)) //deja de ser un array vacio y pasa a ser el array de productos
    }, [])


   

    return products.map(product => { // al ingresar setProducts, se pasa a ser un array de productos y el map los recorre
        return (
            <div className="card" key={product.id}>
                <img src={product.img} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button onClick={() => buyProducts(product)}>Add to cart</button>
            </div>
        )
    })
        

  
}

export default Products