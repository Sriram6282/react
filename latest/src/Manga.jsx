const Manga = (props) =>{
    console.log(props)
    return(
        <div>
            <h1>{props.data.name}</h1>
            <h3>{props.data.price}</h3>
            <p>{props.data.intro}</p>
            <img src={props.data.photo}/>
            
            <h4>{props.data.soldout}</h4>
        </div>
    )
    
}
export default Manga;