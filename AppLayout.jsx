import { Outlet } from "react-router"
import {Header} from "./Header.jsx"
import {Footer} from "./Footer.jsx"
export const AppLayout=()=>{
    
    return <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
}