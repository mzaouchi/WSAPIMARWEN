import { useNavigate } from "react-router-dom"

const PrivateRoute=({children, auth})=>{

    const navigate = useNavigate()
    
    return(

        <div>
            {
                auth ? children : navigate('/')
            }
        </div>
    )
}

export default PrivateRoute