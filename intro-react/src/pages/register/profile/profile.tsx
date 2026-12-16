import { Link } from 'react-router';
import style from './profile.module.css';

export default function ProfilePage(){
    return(
        <>
            <h1 className={`${style.first} ${style.second}`}>Profile</h1>
            <Link to='/'>Home Page</Link>
        </>
    )
};