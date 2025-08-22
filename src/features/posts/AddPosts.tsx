import type React from "react";
import { useAddNewPostsMutation } from "../../app/apiSlice"
import { useAppSelector } from "../../app/hooks";
import { getCurrentUserSelector } from "../auth/AuthSlice";
import type { NewPostAdd } from "./postSlice";



interface AddNewPostFields extends HTMLFormControlsCollection {
    title : HTMLInputElement,
    body: HTMLInputElement
}

interface AddFormElements extends HTMLFormElement {
    readonly elements: AddNewPostFields
}


const AddNewPost = () => {
    const [addNewPost] = useAddNewPostsMutation();
    const currentUserId = useAppSelector(getCurrentUserSelector)


    const handleSubmit = async (e: React.FormEvent<AddFormElements>) => {
        e.preventDefault()


        const { elements } = e.currentTarget
        const form = e.currentTarget

        const title = elements.title.value
        const body = elements.body.value

        if (title && body) {
            try {
                const createPost = await addNewPost({userId: currentUserId!, title: title, body: body} as NewPostAdd).unwrap()
                console.log('you create post', createPost) // use unwrap to see what i create(namely whole object and be ensure that i create something)
                form.reset()
            } catch(err) {
                console.log(err);
            }
        }
    }


    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title:</label><input id="title" type="text" name='title' required/>
            <label htmlFor="body">Discription:</label><input id="body" type="text" name='body' required/>
            <button type="submit">Add new Post</button>
        </form>
    </section>

}


export default AddNewPost