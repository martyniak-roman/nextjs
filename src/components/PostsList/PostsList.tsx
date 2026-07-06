import { FC } from "react"
import { IPost } from "@/models/IPost";
import Post from "../Post/Post";

interface PostsListsProps {
  posts: IPost[];
}

const PostsList:FC<PostsListsProps> = ({posts}) => {
  return (
    <div>
        {posts.map(post => {
          return <Post post={post} key={post.id}/>
        })}
    </div>
  )
}

export default PostsList