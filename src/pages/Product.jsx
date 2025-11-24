
import {Link,Outlet} from 'react-router-dom'
const Product = () => {
  return (
    <div>
      {/* <h1>Product Page</h1> */}
      <div className='flex justify-arround gap-10 px-3 py-4  '>
        <Link className='bg-blue-800 rounded-2xl p-4 text-white' to="men">Mens's Collection</Link>
        <Link className='bg-blue-800 rounded-2xl p-4 text-white' to="women">Womens's Collection</Link>
        <Link className='bg-blue-800 rounded-2xl p-4 text-white' to="kid">Kid's Collection</Link>
       <Outlet/>
      </div>
     
    </div>
  )
}

export default Product
