import { getComments } from "@/services/comment.service";
import CommentsList from "@/components/CommentsList/CommentsList";

export default async function CommentsPage() {
 const comments = await getComments()

  return (
    <>
    <CommentsList comments={comments} />
    </>
  );
}