import { NavLink, useRouteError } from "react-router"

export const ErrorPage=()=>{
    const error=useRouteError();
    console.log(error);
    return <>
    <div className="errorEle">
<h1>{error.statusText}</h1>

    </div>
    <NavLink to="/"><button className="back-btn">Go Back</button></NavLink>
    </>
}