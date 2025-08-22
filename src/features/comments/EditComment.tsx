import { useNavigate } from "react-router-dom"
import { useDeleteCommentMutation, useGetCommentsQuery, useGetPostsQuery, useUpdateCommentMutation } from "../../app/apiSlice"



interface EditCommentFields extends HTMLFormControlsCollection {
    name: HTMLInputElement,
    body: HTMLInputElement
}

interface EditFormComment extends HTMLFormElement {
    readonly elements: EditCommentFields
}


const EditSingleComment = ({currentId}: {currentId: string}) => {
    const {data} = useGetCommentsQuery() 
    const {data: posts} = useGetPostsQuery()
    const [updateComment] = useUpdateCommentMutation() 
    const [deleteCurrentComment] = useDeleteCommentMutation()
    const navigate = useNavigate()

    const currentComment = data?.find(comment => comment.id === currentId)
    console.log(currentComment);

    const currentIdPost = posts?.find(post => String(post.id) ===  String(currentComment?.postId))
    console.log(currentIdPost);

    const handleSubmit = async (e: React.FormEvent<EditFormComment>) => {
        e.preventDefault()

        const {elements} = e.currentTarget
        const form = e.currentTarget

        const name = elements.name.value
        const body = elements.body.value

        if (name && body) {
            try {
                const editComment = await updateComment({id: currentComment?.id!, name: name, body: body, email: currentComment?.email!,
                    postId: currentComment?.postId!
                }).unwrap()

                console.log(editComment)
                form.reset()
            } catch(err) {
                console.log(err)
            }
        }
    }

    const handeDelete = async () => {
        try {
            await deleteCurrentComment(currentComment?.id!)
            navigate(`/posts/${currentIdPost?.id}`)
        } catch(err) {
            console.log(err)
        }
    }


    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name'/>
            <label htmlFor="body">Discription:</label><input id="body" type="text" name='body'/>
            <button type="submit">Edit this Comment</button>{' '}<button onClick={handeDelete}>Delete</button>
        </form>
    </section>

}

export default EditSingleComment