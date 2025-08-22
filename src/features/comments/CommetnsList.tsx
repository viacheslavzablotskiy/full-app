import { useGetCommentsQuery, useGetUsersQuery} from "../../app/apiSlice"
import { Link } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"
import { getCurrentUserSelector } from "../auth/AuthSlice"

const CommentsList = ({postIdCommet}: {postIdCommet: string}) => {
    const currentUserId = useAppSelector(getCurrentUserSelector)
    const {data: users} = useGetUsersQuery()
    const {data} = useGetCommentsQuery()

    const commetnsUnderThisPost = data?.filter(comment => String(comment.postId) === String(postIdCommet))
    const currentUser = users?.find(user => user.id === currentUserId)
    

    const listComments = commetnsUnderThisPost?.slice(-10).map(comment => {
        
        const isAuthorComment = currentUser?.email === comment.email
        
        return <article className="post-excerpt" key={comment.id}>
                    {isAuthorComment ? (<Link to={`/comments/${comment.id}`}>{comment.name}</Link>) : (
                        <h3>{comment.name}</h3>
                    )}
                    <p>by <span>{comment.email}</span></p>
                    <p>
                        {comment.body}
                    </p>
            </article>
})


    return <section className="posts-list">
        <h2>Comments ot this Post:</h2>
        {listComments}
    </section>
}


export default CommentsList