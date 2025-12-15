import {BlinkBlur} from 'react-loading-indicators'

const CustomFulScreenLoading = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
        <BlinkBlur color="#6731cc" size="large" text="Loading " textColor="" />
    </div>
  )
}

export default CustomFulScreenLoading
