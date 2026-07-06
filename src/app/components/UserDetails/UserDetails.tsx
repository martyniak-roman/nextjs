import { IUser } from "@/app/models/IUser"

interface UserDetailsProp {
    user: IUser
}
    const UserDetails = ({user}:UserDetailsProp) => {
      return (
    <div>
     <p>{user.name}</p>
     <p>{user.username}</p>
     <p>{user.email}</p>
    </div>
      )
    }
    
    export default UserDetails