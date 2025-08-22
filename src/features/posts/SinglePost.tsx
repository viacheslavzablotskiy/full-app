import { useGetPostsQuery } from "../../app/apiSlice"


const SinglePost = ({currentId}: {currentId: string}) => {
    const {data} = useGetPostsQuery()

    const currentPost = data?.find(post => post.id === currentId)

    if (!currentPost) {
        return <p>This post does not exists</p>
    }

    return <section>
        <article className="post">
            <h3>{currentPost.title}</h3>
            <p>{currentPost.title.substring(0, 100)}</p>
        </article>
    </section>
}

export default SinglePost