import { Link } from "react-router-dom"
import { useGetPostsQuery} from "../../app/apiSlice"
import PostAuthor from "./PostAuthor"

const PostLists = () => {
    const {data} = useGetPostsQuery()

    const listOfPosts = data?.slice(-10).map(post => (
        
        <article className="post-excerpt" key={post.id}>
            <Link to={`${post.id}`}>{post.title}</Link>
            <div>
                <PostAuthor userId = {String(post.userId)}/>
            </div>
            <p className="post-content">{post.body.substring(0, 100)}</p>
        </article>))

    return <section className="posts-list">
        <h2>Posts</h2>
        {listOfPosts}
    </section>
}
// convert to toString() because i have data from placeholder with userId like number, but due to i create new id via rtk i create id like string
// and that why i use it, for data that i load before work with own
export default PostLists