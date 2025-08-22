import React, { useState } from "react";
import { useGetUsersQuery } from "../../app/apiSlice"
import { useAppDispatch } from "../../app/hooks";
import { loginUser } from "./AuthSlice";
import { useNavigate } from "react-router-dom";





interface AuthFormFileds extends HTMLFormControlsCollection {
    username: HTMLInputElement,
    name: HTMLInputElement,
    email: HTMLInputElement,
}

interface AddFormElemnts extends HTMLFormElement {
    readonly elements: AuthFormFileds
}


const LoginPage = () => {
    const dispatch = useAppDispatch()
    const {data: Allusers} = useGetUsersQuery();
    const [err, setError] = useState('')
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent<AddFormElemnts>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const username = elements.username.value
        const name = elements.name.value
        const email = elements.email.value
        console.log(Allusers);
        
        const userIsExists = Allusers?.find(user => user.username === username && user.email === email && user.name === name)
        console.log(userIsExists);
        

        if (userIsExists) {
            dispatch(loginUser({userId: userIsExists.id}))
            navigate('/posts')
        } else {
            setError('your username or email is worng, tre again')
        }
    }

    const handleToSignUp = () => {
        navigate('/signup')
    }


    return <section>
        <h1>Please sign up or sign in</h1>
        {err && <p style={{color: 'red', marginBottom:'1rem'}}>{err}</p>}
        <form onSubmit={handleSubmit}>
            <label htmlFor="useranme">Username:</label><input id="username" type="text" name='username' required/>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name' required/>
            <label htmlFor="email">Email:</label><input id="email" type="text" name='email' required/>
            <button type="submit">Sign In</button> {' '} <button type="button" onClick={handleToSignUp}>Sign Up</button>
        </form>
    </section>
}

export default LoginPage