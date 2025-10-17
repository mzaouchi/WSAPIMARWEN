import { Link } from "react-router-dom"

const NavUser=({auth,setAuth})=>{
    return(
        <ul>
            <Link to='/'><li>Home</li></Link>


            {
                auth ? 
                <>
                <Link to='/Users'><li>Users</li></Link>
                <button onClick={()=>setAuth(!auth)}>Logout</button>
                </>
                :
                <button onClick={()=>setAuth(!auth)}>SignIn</button>

            }
            
        </ul>
    )
}
export default NavUser