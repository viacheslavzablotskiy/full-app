import { useGetCommentsQuery } from "../../app/apiSlice"



const SingleComment = ({currentId}: {currentId: string}) => {
    const { data } = useGetCommentsQuery()

    const currentComment = data?.find(comment => comment.id === currentId)

    return (
        <article className="post-excerpt" style={{margin: '5%'}}>
            <h3>{currentComment?.name}</h3>
            <p>by <span>{currentComment?.email}</span></p>
            <p>{currentComment?.body.substring(0, 100)}</p>
        </article>
    )
}

export default SingleComment