import { useGetUsersQuery } from "../../app/apiSlice"

interface UserId {
    userId: string | null
}

const PostAuthor = ({userId}: UserId) => {
    const {data} = useGetUsersQuery()
    
    const userameAuthorPost = data?.find(user => user.id === userId)

    return <p>
        by <span>{userameAuthorPost?.username}</span>
    </p>

}


export default PostAuthor