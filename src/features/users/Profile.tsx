import { useNavigate, useParams } from "react-router-dom"
import { useGetUsersQuery } from "../../app/apiSlice"


const ProfilePage = () => {
    const {userId} = useParams()
    const navigate = useNavigate()
    console.log(userId);
    
    const { data } = useGetUsersQuery()

    const currentUserData = data?.find(user => user.id === userId)

    const handleEditUser = () => {
        navigate(`/editUser/${currentUserData?.id}`)
    }

    return <section>
        <h3>Name: {currentUserData?.name}</h3>
        <h3>Username: {currentUserData?.username}</h3>
        <h3>Email: {currentUserData?.email}</h3>

        <button onClick={handleEditUser}>Edit</button>
    </section>
}

export default ProfilePage