import { IUser } from "@/app/models/IUser";
import { FC } from "react"
import User from "../User/User";

interface UsersListProps {
  users: IUser[];
}

const UsersList:FC<UsersListProps> = ({users}) => {
  return (
    <div>
        {users.map(user => {
          return <User user={user} key={user.id} />
        })}
    </div>
  )
}

export default UsersList