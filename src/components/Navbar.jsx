
import {Link} from "react-router-dom"
const Navbar = () => {
  return (
    <div className='flex justify-between px-13 py-4 bg-pink-400 '>
      <h2 className='text-3xl font-bold '>Lenovo Brand</h2>
      <div className='flex justify-between gap-6 text-2xl'>
       <Link to='/'>Home</Link>
       <Link to='/about'>About</Link>
       <Link to='/course'>Course</Link>
       <Link to='/product'>Product</Link>
      </div>
    </div>
  )
}

export default Navbar
