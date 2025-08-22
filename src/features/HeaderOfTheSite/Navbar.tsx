import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { getCurrentUserSelector, logoutUser } from "../auth/AuthSlice"
import { Link } from "react-router-dom"

const Navbar = () => {
    const isAuthUser = useAppSelector(getCurrentUserSelector)
    const dispatch = useAppDispatch()

    let navContent: React.ReactNode = null;

    if (isAuthUser) {
        const onLogoutButtton = () => {dispatch(logoutUser())}

        navContent = (
            <div className="navContent">
                <div className="navLinks">
                    <Link to={'/posts'}>Posts</Link>
                    <Link to={'/userAlbums'}>User's album</Link>
                    <Link to={`users/${isAuthUser}`}>Profile</Link>
                </div>
                <div className="userDetails">
                    <button className="button small" onClick={onLogoutButtton}>Logout</button>
                </div>
            </div> 
        )
        }



    return <nav>
        <section>
            <h1>Welcome to my sity</h1>
            {navContent}
        </section>
    </nav>
}

export default Navbar