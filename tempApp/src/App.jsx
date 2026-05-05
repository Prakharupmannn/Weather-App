import React from 'react'
import Tempapp from './components/Tempapp'
import WeatherBackground from './components/WeatherBackground'

const App = () => {

  const getWeatherCondition = () => weather && ({
    main: 
  })
  return (
    <div className='min-h-screen'>
      <WeatherBackground condition={getWeatherCondition()}/>
    </div>
    
  )
}

export default App