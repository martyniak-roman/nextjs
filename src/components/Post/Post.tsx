import { IPost } from "@/models/IPost"
import Link from "next/link"
import { FC } from "react"

interface PostProps {
    post: IPost
}

const Post:FC<PostProps> = ({post}) => {
  return (
    <div className="border">
     <Link href={`/posts/${post.id}`}><p className="text-red-950">{post.title}</p></Link>
     <p>{post.body}</p>
    </div>
  )
}

export default Post