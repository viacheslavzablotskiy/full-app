import { useParams } from "react-router-dom"
import { useGetAlbumsQuery, useGetUsersQuery } from "../../app/apiSlice"
import { Link } from "react-router-dom"




const AlbumsUserPage = () => {
    const {userId} = useParams()
    console.log(userId);
    
    const { data: users } = useGetUsersQuery()
    const { data } = useGetAlbumsQuery()

    const currentUser = users?.find(user => user.id === userId)

    const arrayAlbumCurrentUser = data?.filter(album => String(album.userId) === String(userId))

    let navContent;

    if (arrayAlbumCurrentUser?.length === 0) {
        navContent = <p>This user does not have any albums</p>
    } else {

    navContent = arrayAlbumCurrentUser?.map(album => (
        <article className="post-excerpt" key={album.id} style={{marginBottom:'1rem', backgroundColor:'blanchedalmond'}}>
            <Link to = {`/photos/${album.id}`}>{album.title}</Link>
        </article>
    ))
    }

    return <section>
        <h3>Albums of {currentUser?.name}</h3>
        {navContent}
    </section>
}


export default AlbumsUserPage