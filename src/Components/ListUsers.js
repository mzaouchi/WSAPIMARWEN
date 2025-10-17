import axios from "axios"
import { useEffect, useState } from "react"
import CardUser from "./CardUser"

const ListUsers=()=>{

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [err,setErr] = useState(false)
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res)=>setUsers(res.data))
        .then(()=>setLoading(false))
        .catch((errors)=> setErr(true))
    },[])

    return(
        <div>
            <h1>List Users</h1>

            {
               (loading && err == false) ? <h1>Mazel Zid Osbor</h1> : (loading == false && err == false)? users.map((el,i,t)=> <CardUser key={el.id} el={el}/>) : <h1>Error API</h1>
            }
        </div>
    )
}

export default ListUsers