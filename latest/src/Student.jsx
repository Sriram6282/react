const Student = (props) =>{
    console.log(props);

    return(
    <div>
        
        <h6>{props.name}</h6>
        <h6>{props.age}</h6>
        <h1>{props.behaviour}</h1>


    </div>
    )
};
export default Student;

// const sum = (a,b) =>{
//     return a+b;

// }
// sum(5,1);