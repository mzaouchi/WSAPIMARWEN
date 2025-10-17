import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const UserDescription=()=>{
    const {id} = useParams()
    const [user,setUser] = useState({})
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res)=> setUser(res.data))
        .then(()=> setLoading(false))
        .catch((errors)=> console.log(errors))
    },[])

    return(
        <div>
            {
                loading ? 

                <h1>Mazel</h1>

                :

                <>
                 <h1>{user.name}</h1>
                 <h2>{user.address.street}</h2>
                </>
            }
           
        </div>
    )
}

export default UserDescription