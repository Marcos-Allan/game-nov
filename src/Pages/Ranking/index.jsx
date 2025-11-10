import { useEffect, useState } from 'react'

//IMPORTAÇÃO DOS COMPONENTES
import Background from '../../components/Background'
import SelectPerson from '../../components/SelectPerson/indx'
import Title from '../../components/Title'

import image1 from '../../../public/0.png'
import image2 from '../../../public/1.png'
import image3 from '../../../public/2.png'
import axios from 'axios'

export default function Ranking() {

  const [persons, setPersons] = useState([])

  function reorderUsers() {
    setPersons(prev =>
      [...prev].sort((a, b) => b.points - a.points)
    )
  }

  function getUsers() {
    axios.get(`https://back-nov.onrender.com/users`)
    .then((response) => {
      console.log(response.data)
      setPersons(response.data)
      console.log(my)
    })
    .catch((error) => {
      console.log(error)
    })
  }

  useEffect(() => {
    getUsers()
  },[])

  useEffect(() => {
    reorderUsers()
  },[])

  const my = localStorage.getItem("user_photho_game") ? JSON.parse(localStorage.getItem("user_photho_game")) : null

  return (
    <div className={`w-dvw h-dvh flex flex-col items-center justify-start bg-primary`}>
      <Background />
      
      <Title title={'Ranking'} />

      <div className='mt-[120px] w-full flex items-start justify-around z-3 flex-wrap overflow-scroll'>
        
        {persons.map((user, i) => (
          <div className={`w-[90%] border-2 ${my !== null && user._id === my._id ? "border-quartenary" : 'border-terciary'} flex items-center justify-between mb-6 py-3`}>
            <div className={`flex items-center pl-3.5 grow`}>
              <div
                className={`relative w-[100px] h-[100px] mr-3 ${my !== null && user._id === my._id ? "bg-quartenary" : 'bg-terciary'} p-0.5`}
              >
                <div
                  className={`w-full h-full`}
                  style={{ backgroundImage: `url('${user.img}')`, backgroundSize: 'cover' }}
                />
                <div className={`absolute top-0 left-0 w-2.5 h-2.5 bg-secondary`} />
                <div className={`absolute bottom-0 left-0 w-2.5 h-2.5 bg-secondary`} />
                <div className={`absolute top-0 right-0 w-2.5 h-2.5 bg-secondary`} />
                <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 bg-secondary`} />
              </div>
              <p className={`${my!== null && user._id === my._id ? "text-quartenary" : 'text-terciary'} text-[20px]`}>{user.name} {my !== null && user._id === my._id && "(Você)"}</p>
            </div>
            <h2 className={`mx-5 text-center text-4xl ${my !== null && user._id === my._id ? "text-quartenary" : 'text-terciary'}`}>
              {user.points}
            </h2>
          </div>
        ))}
      </div>
    </div>
  )
}

