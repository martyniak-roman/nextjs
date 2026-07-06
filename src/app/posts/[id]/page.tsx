import PostDetails from "@/components/PostDetails/PostDetails";
import { getPostById } from "@/services/post.service";
import { Metadata } from "next";

interface PostDetailsPageProps {
    params: Promise<{id:string}>
}

export const generateMetadata = async ({params}:PostDetailsPageProps):Promise<Metadata> => {
  const {id} = await params;
  return {
    title: 'Post page' + id
  }
}

export default async function PostDetailsPage({params}: PostDetailsPageProps) {
    const {id} = await params;
    const post = await getPostById(id);

  return (
    <>
    <PostDetails post={post} />
    </>
  );
}