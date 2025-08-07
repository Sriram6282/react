import Child from './Child'
const Parent = ({name}) =>{
    console.log(name)
    return(
        <Child name = {name}/>
        
    )
}
export default Parent;