import { Link } from "react-router"
import style from './login.module.css'

export default function LoginPage(){
return(
    <>
    <h1 className={`${style.first} ${style.second}`}>Halaman Masuk</h1>
    <Link to='/'>Home Page</Link>
    </>
)
}