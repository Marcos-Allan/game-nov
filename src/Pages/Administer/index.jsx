import { useEffect, useState } from 'react'

//IMPORTAÇÃO DOS ÍCONES
import { FaPlus, FaMinus } from "react-icons/fa"

//IMPORTAÇÃO DOS COMPONENTES
import Background from '../../components/Background'
import Title from '../../components/Title'
import axios from 'axios'

export default function Administer() {

  const [persons, setPersons] = useState([])
  const [newPersons, setNewPersons]  = useState(persons)

  const [selectPerson, setSelectPerson] = useState(null)

  const my = localStorage.getItem("user_photho_game") ? JSON.parse(localStorage.getItem("user_photho_game")) : null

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
    setNewPersons(persons)
  },[persons])
  
  useEffect(() => {
    reorderUsers()
  },[persons])
  

  function reorderUsers() {
    setNewPersons(prev =>
      [...prev].sort((a, b) => b.points - a.points)
    )
  }

  function addPointsUser(id) {
    setNewPersons(prev =>
      prev.map(user =>
        user._id === id
          ? { ...user, points: user.points + 10 }
          : user
      )
    ) 
  }
  
  function minusPointsUser(id) {
    setNewPersons(prev =>
      prev.map(user =>
        user._id === id
          ? { ...user, points: user.points - 10 }
          : user
      )
    ) 
  }

  function updateDataBase() {
    axios.put(`https://back-nov.onrender.com/update-users`,{
      users: newPersons
    })
    .then((response) => {
      console.log(response.data)
      setSelectPerson(null)
      setPersons(newPersons)
    })
    .catch((error) => {
      console.log(error)
    })
  }

  return (
    <div className={`w-dvw h-dvh flex flex-col items-center justify-start bg-primary`}>
      <Background />
      
      <Title title={'ADM'} />

      <div className='mt-[100px] w-full flex items-start justify-around z-3 flex-wrap overflow-scroll pt-14'>
        
        {newPersons.map((user) => (
          <div
            className={`relative w-[90%] border-2 ${my !== null && user._id === my._id ? "border-quartenary" : 'border-terciary'} flex items-center justify-between mb-6 py-3`}
          >
            <div
              onClick={() => {
                addPointsUser(user._id)
                setSelectPerson(user)
              }}
              className={`absolute -top-2.5 -right-2.5 w-[30px] h-[30px] flex items-center justify-center text-[#fefefe] text-[18px] bg-[#19eb43]`}
            >
              <FaPlus />
            </div>
            
            <div
              className={`absolute -top-2.5 -left-2.5 w-[30px] h-[30px] flex items-center justify-center text-[#fefefe] text-[18px] bg-[#eb3519] z-3`}
              onClick={() => {
                minusPointsUser(user._id)
                setSelectPerson(user)
              }}
            >
              <FaMinus />
            </div>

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
              <p className={`${my !== null && user._id === my._id ? "text-quartenary" : 'text-terciary'} text-[20px]`}>{user.name} {my !== null && user._id === my._id && "(Você)"}</p>
            </div>
            <h2 className={`mx-5 text-center text-4xl ${my !== null && user._id === my._id ? "text-quartenary" : 'text-terciary'}`}>
              {user.points}
            </h2>
          </div>
        ))}
      </div>

      {selectPerson !== null && (
        <div className={`w-full h-[110px] fixed bottom-0 left-0 flex items-center justify-center bg-terciary opacity-[0.85] z-4`}>
          <div
                className={`w-[80%] bg-secondary text-terciary text-center py-3 absolute bottom-0 mb-6`}
                onClick={() => {
                  updateDataBase()
                }}
            >
                <p className={`text-2xl`}>Confirmar</p>
                <div className={`absolute top-0 left-0 w-3 h-[20%] bg-terciary `} />
                <div className={`absolute bottom-0 left-0 w-3 h-[20%] bg-terciary `} />
                <div className={`absolute top-0 right-0 w-3 h-[20%] bg-terciary `} />
                <div className={`absolute bottom-0 right-0 w-3 h-[20%] bg-terciary `} />
            </div>
        </div>
      )}
    </div>
  )
}

