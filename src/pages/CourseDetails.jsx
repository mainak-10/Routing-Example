
import { useParams } from 'react-router-dom'

const CoueseDetails = () => {
  const Params = useParams();
  return (
    <div>
      <h1>{Params.xyz} Course Detail Page</h1>
    </div>
  )
}

export default CoueseDetails
