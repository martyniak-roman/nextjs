import CommentDetails from "@/components/CommentDetails/CommentDetails";
import { getCommentsById } from "@/services/comment.service";
import { Metadata } from "next";

interface CommentDetailsPageProps {
    params: Promise<{id:string}>
}

export const generateMetadata = async ({params}:CommentDetailsPageProps):Promise<Metadata> => {
  const {id} = await params;
  return {
    title: 'Comment page' + id
  }
}
  

export default async function CommentDetailsPage({params}: CommentDetailsPageProps) {
    const {id} = await params;
    const comment = await getCommentsById(id);

  return (
    <>
    <CommentDetails comment={comment} />
    </>
  );
}