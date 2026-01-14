import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";


const ProtectedRoute = ({children}) =>{
    const dispatch = useDispatch();
    const {isAuthenticated} = useSelector((state)=> state.auth);

    const token = localStorage.getItem("token");

    useEffect(()=>{
        if(token && !isAuthenticated){
            dispatch(getUserInfo());
        }
    
    }, [token, isAuthenticated, dispatch]);

    if(!token){
        return <Navigate to="/login" />
    }

    return children;
}

export default ProtectedRoute