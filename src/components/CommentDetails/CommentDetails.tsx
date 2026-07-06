import { IComment } from "@/models/IComment"
import { IPost } from "@/models/IPost"

interface CommentDetailsProps {
    comment: IComment
}
    const CommentDetails = ({comment}:CommentDetailsProps) => {
      return (
    <div>
     <p>Comment ID: {comment.id}</p>
     <p>Email: {comment.email}</p>
     <p>Body: {comment.body}</p>
    </div>
      )
    }
    
    export default CommentDetails