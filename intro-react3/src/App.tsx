import { Link } from "react-router"

function HomePage(){
  return(
    <>
    <h1>Beranda</h1>
    <Link to='/register'>Daftar</Link>
    <Link to='/login'>Masuk</Link>
    </>
  )
}

export default HomePage