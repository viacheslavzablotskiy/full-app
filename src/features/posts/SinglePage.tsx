import { useNavigate, useParams } from "react-router-dom"
import {useGetPostsQuery } from "../../app/apiSlice"
import PostAuthor from "./PostAuthor"
import CommentsList from "../comments/CommetnsList"
import AddNewComment from "../comments/AddNewComment"
import { useAppSelector } from "../../app/hooks"
import { getCurrentUserSelector } from "../auth/AuthSlice"


const SinglePage = () => {
    const currentUserId = useAppSelector(getCurrentUserSelector)
    const {postId} = useParams()
    const { data:posts } = useGetPostsQuery()
    const navigate = useNavigate()

    let postContent;
    const currentPost = posts?.find(post => post.id === postId)
    
    

    if (currentPost) {
        postContent = (
                <article className="post">
                    <h1>{currentPost.title}</h1>
                    <div>
                        <PostAuthor userId={currentPost.userId.toString()}/>
                    </div>
                    <p>{currentPost.body}</p>
                </article>
        ) 
    } else {
        postContent = (
            <p>This post does not exists</p>
        )
    }

    const handleEditPost = () => {
        navigate(`/posts/editPost/${postId}`)
    }

    return <>
        <section>
            {postContent}
            <button onClick={handleEditPost}>Edit Post</button>
            {/* {String(currentUserId) === String(currentPost?.userId) && (
                <button onClick={handleEditPost}>Edit Post</button>
            )} */}
        </section>
        <AddNewComment postIdComment = {postId!}/>
        <CommentsList postIdCommet = {postId!}/>
    </>
}

export default SinglePage