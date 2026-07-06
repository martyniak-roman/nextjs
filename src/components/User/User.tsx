import { IUser } from "@/models/IUser"
import Link from "next/link"
import { FC } from "react"

interface UserProps {
    user: IUser
}

const User:FC<UserProps> = ({user}) => {
  return (
    <div className="border">
     <Link href={`/users/${user.id}`}><p className="text-red-950 font-medium">{user.name}</p></Link>
     <p>{user.username}</p>
     <p>{user.email}</p>
    </div>
  )
}

export default User