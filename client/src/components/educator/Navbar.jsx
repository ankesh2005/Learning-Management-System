import {assets, dummyEducatorData} from '../../assets/assets'
import {useUser,UserButton} from '@clerk/react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  const educatorData=dummyEducatorData
  const {user}=useUser()
  return (
    <div className='flex items-center justify-between px-4 md:px-8 border-b border-gray-500 py-3'>
      <Link>
      <img src={assets.logo} alt="logo" className='w-28 lg:2-32' />
      </Link>
      <div className='flex items-center gap-5 text-gray-500 relative'>
        <p>
          hi!{user?user.fullName:'Developers'}
        </p>
        {
          user?<UserButton />:<img className='w-8' src={assets.profile_img} alt="profile"/>
        }
      </div>
    </div>
  )
}

export default Navbar