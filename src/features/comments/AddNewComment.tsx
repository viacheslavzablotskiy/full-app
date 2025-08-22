import type React from "react";
import { useAddNewCommentMutation, useGetUsersQuery } from "../../app/apiSlice";
import { useAppSelector } from "../../app/hooks"
import { getCurrentUserSelector } from "../auth/AuthSlice"


interface AddNewCommentFields extends HTMLFormControlsCollection {
    name: HTMLInputElement,
    body: HTMLInputElement,
}


interface AddNewCommentForm extends HTMLFormElement {
    readonly elements: AddNewCommentFields
}


const AddNewComment = ({postIdComment} : {postIdComment: string}) => {
    const currentUserId = useAppSelector(getCurrentUserSelector);
    const { data } = useGetUsersQuery()
    const [addNewComment] = useAddNewCommentMutation()

    const currentUser = data?.find(user => user.id === currentUserId)

    const handleSubmit = async (e: React.FormEvent<AddNewCommentForm>) => {
        e.preventDefault()


        const { elements } = e.currentTarget
        const form = e.currentTarget

        const name = elements.name.value
        const body = elements.body.value

        if (name && body) {
            try {
                const createComment = await addNewComment({postId: postIdComment, name: name, body: body, email: currentUser?.email!}).unwrap()
                console.log(createComment);
                form.reset()
            } catch(err) {
                console.log(err);
            }
        }
    }

    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name' required/>
            <label htmlFor="body">Discription:</label><input id="body" type="text" name='body' required/>
            <button type="submit">Add new Comment</button>
        </form>
    </section>
}


export default AddNewComment