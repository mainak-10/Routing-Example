
import { useNavigate } from 'react-router-dom'
const NavBar2 = () => {
  const navigate = useNavigate()
  return (
    <div className='flex justify-center gap-8 py-4 text-white'>
      <button className='bg-green-700 rounded-2xl p-4 hover:scale-90' onClick={()=>{navigate(-1)}}>Previous</button>
      <button className='bg-green-700 rounded-2xl p-4 hover:scale-90' onClick={()=>{navigate("/")}}>Back To Home</button>
      <button className='bg-green-700 rounded-2xl p-4 hover:scale-90' onClick={()=>{navigate(+1)}}>Next</button>
    </div>
  )
}

export default NavBar2
