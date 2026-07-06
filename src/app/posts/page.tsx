import { getPosts } from "@/services/post.service";
import PostsList from "@/components/PostsList/PostsList";

export default async function PostPage() {
 const posts = await getPosts()

  return (
    <>
    <PostsList posts={posts}/>
    </>
  );
}