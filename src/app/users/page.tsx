import UsersList from "../../components/UsersList/UsersList";
import { getUsers } from "../../services/user.service";

export default async function UserPage() {
 const users = await getUsers();

  return (
    <>
    <UsersList users={users} />
    </>
  );
}
