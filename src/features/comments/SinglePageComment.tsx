import { useParams } from "react-router-dom"
import SingleComment from "./SingleComment"
import EditSingleComment from "./EditComment"



const SinglePageComment = () => {
    const {commentId} = useParams()

    return <>
    <SingleComment currentId = {commentId!}/>
    <EditSingleComment currentId = {commentId!}/>
    </>
}

export default SinglePageComment