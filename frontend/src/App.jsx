import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [name, setName] = useState('mohamed')
  const [message, setMessage] = useState('')
  const [icon, setIcon] = useState('')
  useEffect(() => {
    const getData = async () => {
    try {
      const response = await axios.get('/api/test')
      setName(response.data.name[0])
      setMessage(response.data.message)
      setIcon(response.data.icon)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    }
    getData()
  }, [])


  return (
    <>
     <h1>{name}</h1>
     <p>{message}</p>
     <img src={icon} alt="icon"></img>
    </>
  )
}

export default App
