import UserDetails from "@/components/UserDetails/UserDetails";
import { getUserById } from "@/services/user.service";
import { Metadata } from "next";

interface UserDetailsPageProps {
    params: Promise<{id:string}>
}

export const generateMetadata = async ({params}:UserDetailsPageProps):Promise<Metadata> => {
  const {id} = await params;
  return {
    title: 'User page' + id
  }
}

export default async function UserDetailsPage({params}: UserDetailsPageProps) {
    const {id} = await params;
 const user = await getUserById(id);

  return (
    <>
    <UserDetails user={user}/>
    </>
  );
}
