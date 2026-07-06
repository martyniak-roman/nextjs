import { FC } from "react"
import { IComment } from "@/models/IComment";
import Comment from '../Comment/Comment'

interface CommentsListProps {
  comments: IComment[];
}

const CommentsList:FC<CommentsListProps> = ({comments}) => {
  return (
    <div>
        {comments.map(comment => {
          return <Comment comment={comment} key={comment.id} />
        })}
    </div>
  )
}

export default CommentsList