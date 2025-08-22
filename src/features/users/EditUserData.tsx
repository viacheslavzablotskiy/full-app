import { useNavigate, useParams } from "react-router-dom"
import { useUpdateUserMutation } from "../../app/apiSlice"


interface EditCurrentUser extends HTMLFormControlsCollection {
    username: HTMLInputElement,
    name: HTMLInputElement,
    email: HTMLInputElement,
}

interface EditCurrentUseForm extends HTMLFormElement {
    readonly elements: EditCurrentUser
}



const EditUserData = () => {
    const {userId} = useParams()
    const [editCurrentUser] = useUpdateUserMutation()
    const navigate = useNavigate()


    const handleSubmit = async (e: React.FormEvent<EditCurrentUseForm>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const form = e.currentTarget

        const username = elements.username.value
        const name = elements.name.value
        const email = elements.email.value

        if (username && name && email) {
            try {
                const editCurrUser = await editCurrentUser({id: userId, username: username, name: name, email: email}).unwrap()
                console.log(editCurrUser);
                form.reset()
                navigate(`/users/${userId}`)
            } catch(err) {
                console.log(err);
            }
        }

    }


    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">Username:</label><input id="username" type="text" name='username' required/>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name' required/>
            <label htmlFor="email">Email:</label><input id="email" type="text" name='email' required/>
            <button type="submit">Edit current user</button>
        </form>
    </section>
}

export default EditUserData