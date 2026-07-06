import { IPost } from "@/models/IPost"

interface PostDetailsProps {
    post: IPost
}
    const PostDetails = ({post}:PostDetailsProps) => {
      return (
    <div>
     <p>Post ID: {post.id}</p>
     <p>Title: {post.title}</p>
     <p>Body: {post.body}</p>
    </div>
      )
    }
    
    export default PostDetails