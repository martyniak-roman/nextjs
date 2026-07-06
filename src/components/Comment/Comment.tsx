import { IComment } from "@/models/IComment"
import Link from "next/link"
import { FC } from "react"

interface CommentProps {
    comment: IComment
}

const Comment:FC<CommentProps> = ({comment}) => {
  return (
    <div className="border">
     <Link href={`/comments/${comment.id}`}><p className="text-red-950">{comment.email}</p></Link>
     <p>{comment.body}</p>
    </div>
  )
}

export default Comment