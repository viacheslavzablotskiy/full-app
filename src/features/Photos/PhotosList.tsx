import { useParams } from "react-router-dom"
import { useGetPhotosQuery } from "../../app/apiSlice"


const PhotoList = () => {
    const {albumId} = useParams()
    const {data} = useGetPhotosQuery()


    const arrayAlbumsPhotos = data?.filter(photo => String(photo.albumId) === String(albumId))

    let navContent;

    if (arrayAlbumsPhotos?.length === 0) {
        navContent = <p>This album does not have any photos</p>
    } else {
        navContent = arrayAlbumsPhotos?.slice(0, 15).map(photo => (
            <article className="post-excerpt" key={photo.id} style={{marginBottom:'1rem'}}>
                <h3>{photo.title}</h3><br />
                <img src={photo.thumbnailUrl} alt="Loading..." />
            </article>
        ))
    }

    return <section>
        <h3>Photos</h3>
        {navContent}
    </section>
}

export default PhotoList