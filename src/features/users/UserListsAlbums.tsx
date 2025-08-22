import { useGetUsersQuery } from "../../app/apiSlice"
import { Link } from "react-router-dom"


const AlbumsUsers = () => {
    const {data} = useGetUsersQuery()

    const navContent = data?.map(user => (
        <article className="post-excerpt" key={user.id} style={{marginBottom: '1rem'}}>
            <Link to = {`/albums/${user.id}`}>{user.name}</Link><br/>
            <b>by <span>{user.email}</span></b>
        </article>))

    
    return <section>
        <h3>Select albums by user you love</h3>
        {navContent}
    </section>
    
}


export default AlbumsUsers