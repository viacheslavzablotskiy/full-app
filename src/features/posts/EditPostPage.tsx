import { useNavigate, useParams } from "react-router-dom"
import { useDeleteCommentMutation, useDeletePostMutation, useGetCommentsQuery, useGetPostByIdQuery, useGetPostsQuery } from "../../app/apiSlice";
import type React from "react";
import SinglePost from "./SinglePost";
import { usePostUpdateNewMutation } from "../../app/injectedSlice";



interface EditFieldsPost extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    body: HTMLInputElement,
}

interface EditFormPost extends HTMLFormElement {
    readonly elements: EditFieldsPost
}


const EditPostPage = () => {
    const {postId} = useParams();
    const {data} = useGetPostsQuery()
    const {data: comments} = useGetCommentsQuery()
    const [deleteCurrentPost] = useDeletePostMutation()
    const [deleteComment] = useDeleteCommentMutation()
    const [updatePostNewVersion] = usePostUpdateNewMutation()
    const {data: postIdQueryFn} = useGetPostByIdQuery(postId!) // i need this to cashe this id before calling queryFn to work current id, because in this case i will work
    //undefind
    const navigate = useNavigate()

    const currentPost = data?.find(post => post.id === postId)

    const allCommetnsThisPost = comments?.filter(comment => String(comment.postId) === String(currentPost?.id))

    const handleSubmit = async (e: React.FormEvent<EditFormPost>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const form = e.currentTarget

        const title = elements.title.value
        const body = elements.body.value

        if (title && body) {
            try {        
                const editPost = await updatePostNewVersion({
                    id: currentPost?.id!, title: title, body: body, userId: currentPost?.userId!
                }).unwrap()
                
                console.log(editPost);
                
                form.reset()
            } catch(err) {
                console.log(err);
                
            }
        }
        }
    
    const handleDelete = async () => {
        try {
            for (const {id} of allCommetnsThisPost!) {
                await deleteComment(id)
            }

            await deleteCurrentPost(currentPost?.id!)

            navigate('/posts')
        } catch(err) {
            console.log(err)
        }
    }
    
    return <section>
        <SinglePost currentId = {postId!}/>
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title:</label><input id="title" type="text" name='title' required/>
            <label htmlFor="body">Discription:</label><input id="body" type="text" name='body' required/>
            <button type="submit">Add new Post</button>{' '}<button onClick={handleDelete}>Delete</button>
        </form>
    </section>
}

export default EditPostPage