import type React from "react"
import { useAddNewUserMutation, useGetUsersQuery } from "../../app/apiSlice"
import { useState } from "react"
import type { PartialTypeFormForAuth } from "../users/UserSlice"
import { useNavigate } from "react-router-dom"



interface AuthFormFileds extends HTMLFormControlsCollection {
    username: HTMLInputElement,
    name: HTMLInputElement,
    email: HTMLInputElement,
}

interface AddFormElemnts extends HTMLFormElement {
    readonly elements: AuthFormFileds
}


const SignUpPage = () => {
    const {data: AllUsers} = useGetUsersQuery()
    const [addNewUser] = useAddNewUserMutation()
    const [error, setError] = useState('')
    const navigate = useNavigate()
     

    const handleSubmit = async (e: React.FormEvent<AddFormElemnts>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const form = e.currentTarget

        const username = elements.username.value;
        const email = elements.email.value;
        const name = elements.name.value

        const userIsExists = AllUsers?.find(user => (user.email === email && user.username === username && user.name === name)
        || user.username === username ||  user.email === email)

        if (!userIsExists) {
                try {
                    const createUser = await addNewUser({
                        username: username,
                        name: name,
                        email: email
                    } as PartialTypeFormForAuth).unwrap()
                    console.log('User is created', createUser)
                    navigate('/')
                } catch(err) {
                    console.log(err);
                }
        } else {
            setError('this useranme or email is busy')
            form.reset()
        }
    }

    const handleToSignIn = () => {
        navigate('/')
    }

    return <section>
        <h1>Registration</h1>
        {error && <p style={{color: 'red', marginBottom:'1rem'}}>{error}</p>}
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">Username:</label><input id="username" type="text" name='username'/>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name'/>
            <label htmlFor="email">Email:</label><input id="email" type="text" name='email'/>
            <button type="submit">Sign Up</button> {' '} <button onClick={handleToSignIn}>Back to Login Page</button>
        </form>
    </section>
}


export default SignUpPage