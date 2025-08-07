import React from 'react'
import {useEffect,useState} from 'react'

const Users = () => {
    const {id} = useParams();

    const[data,setData] = useState({});

    useEffect(() =>{
        const fetchData = async () =>{
            const res = await fetch(`https://fakestoreapi.com/products/${id}`);
            const data = await res.json();
            setData(data);
        };
        fetchData();
    },[id]);
    return(
        <div>
            <p>{data.id}</p>
            <img src={data.image} alt=""/>
            <h1>{data.title}</h1>
            <p>{data.description}</p>
        </div>

    )
}
export default Users;
