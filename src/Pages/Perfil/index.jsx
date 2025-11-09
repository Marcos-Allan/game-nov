import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'

//IMPORTAÇÃO DOS COMPONENTES
import Background from '../../components/Background'
import SelectPerson from '../../components/SelectPerson/indx'
import Title from '../../components/Title'

import image1 from '../../../public/0.png'
import image2 from '../../../public/1.png'
import image3 from '../../../public/2.png'
import image4 from '../../../public/3.png'
import image5 from '../../../public/4.png'
import image6 from '../../../public/5.png'
import image7 from '../../../public/6.png'
import image8 from '../../../public/7.png'
import image9 from '../../../public/8.png'
import image10 from '../../../public/9.png'
import image11 from '../../../public/10.png'
import image12 from '../../../public/11.png'
import image13 from '../../../public/12.png'
import image14 from '../../../public/13.png'
import image15 from '../../../public/14.png'
import image16 from '../../../public/15.png'
import image17 from '../../../public/16.png'
import image18 from '../../../public/17.png'
import image19 from '../../../public/18.png'
import image20 from '../../../public/19.png'
import image21 from '../../../public/20.png'
import image22 from '../../../public/21.png'
import image23 from '../../../public/22.png'
import image24 from '../../../public/23.png'
import image25 from '../../../public/24.png'
import image26 from '../../../public/25.png'
import image27 from '../../../public/26.png'
import image28 from '../../../public/27.png'
import axios from 'axios'

export default function Perfil() {

  const navigate = useNavigate()

  const [imgs, setImgs] = useState([image1, image2, image3, image4, image5, image6, image7, image8, image9, image10, image11, image12, image13, image14, image15, image16, image17, image18, image19, image20, image21, image22, image23, image24, image25, image26, image27, image28])
  
  const [selectPerson, setSelectPerson] = useState(null)
  const [name, setName] = useState("")
  const user = localStorage.getItem("user_photho_game") ? JSON.parse(localStorage.getItem("user_photho_game")) : null

  function selectPersonImage(i) {
    setSelectPerson(i)
  }

  function createUser() {
    // axios.get(`https://back-nov.onrender.com/users`)
    axios.post(`https://back-nov.onrender.com/register`, {
      name: name,
      img: imgs[selectPerson],
      points: 0
    })
    .then((response) => {
      console.log(response.data)
      if(response.data == "usuário já cadastrado com esse nome"){
        alert("Por favor insira outro nome")
      }else{
        localStorage.setItem("user_photho_game", JSON.stringify(response.data))
        navigate('/ranking')
      }
    })
    .catch((error) => {
      console.log(error)
    })
  }

  useEffect(() => {
    if(user == null){
      return
    }else{
      navigate('/ranking')
    }
  },[])

  return (
    <div className={`w-dvw h-dvh flex flex-col items-center justify-start bg-primary`}>
      <Background />
      
      <Title title={'Escolha seu personagem'} />

      <div className={`relative w-[80%] mt-4`}>
        <input
          type="text"
          className={`bg-[#fefefe] w-full py-2 px-3 focus:outline-none`}
          placeholder="Insira seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className={`bg-primary absolute top-0 left-0 w-[7px] h-[7px]`} />
        <div className={`bg-primary absolute bottom-0 right-0 w-[7px] h-[7px]`} />
        <div className={`bg-primary absolute bottom-0 left-0 w-[7px] h-[7px]`} />
        <div className={`bg-primary absolute top-0 right-0 w-[7px] h-[7px]`} />
      </div>

      <div className='mt-[120px] w-full flex items-start justify-around z-3 flex-wrap overflow-scroll'>
        {imgs.map((img, i) => (
          <SelectPerson
            img={img} 
            selected={selectPerson == i ? true : false}
            i={i}
            onClick={() => {
              selectPersonImage(i)
            }}
          />
        ))}
      </div>

      {selectPerson !== null && name !== "" && (
        <div className={`w-full h-[110px] fixed bottom-0 left-0 flex items-center justify-center bg-terciary opacity-[0.85] z-4`}>
          <div
              className={`w-[80%] bg-secondary text-terciary text-center py-3 absolute bottom-0 mb-6`}
              onClick={() => {
                createUser()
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

