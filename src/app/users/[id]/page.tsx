import UserDetails from "@/app/components/UserDetails/UserDetails";
import { getUserById } from "@/app/services/user.service";

interface UserDetailsProps {
    params: Promise<{id:string}>
}

export default async function UserPage({params}: UserDetailsProps) {
    const {id} = await params;
 const user = await getUserById(id);

  return (
    <>
    <UserDetails user={user}/>
    </>
  );
}
