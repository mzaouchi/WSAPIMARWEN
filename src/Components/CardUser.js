import { Link } from "react-router-dom"

const CardUser=({el})=>{
    return(
        <Link to={`/UserDescription/${el.id}`}>
        <div>
            <h1>{el.name}</h1>
            <h2>{el.address.street}</h2>
        </div>
        </Link>
    )
}

export default CardUser