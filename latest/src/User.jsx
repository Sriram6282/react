import React from 'react'
import {useEffect,useState} from 'react'
import { Link } from 'react-router-dom';

const User = () => {
    const [product,setProduct] = useState([]);
    const [loading,setLoading] = useState(false);

    useEffect(() =>{
      setLoading(true);
        const fetchData = async ()=>{
        const res = await fetch("https://fakestoreapi.com/products") ;
        const data = await res.json();
        setProduct(data);
        setLoading(false);
        };
        fetchData();

    },[])
    if(loading)
    {
      return(
        <h1>Loading....</h1>
      )
    }
    return (
    <div class="product-card">   
    
  {product.map((item)=>{
  return (
        <ul id={item.id}>
            <li>
                <img src={item.image}/>
                <h1>{item.title}</h1>
                <p>{item.price}</p>
                <Link to={`/products/${item.id}`}>View Product
                </Link>
            </li>

        </ul>
  )
  })}
  </div>
)
}

export default User;