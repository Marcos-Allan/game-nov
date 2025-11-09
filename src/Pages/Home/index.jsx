//IMPORTAÇÃO DOS COMPONENTES
import Background from '../../components/Background/index'
import Title from '../../components/Title/index'
import Text from '../../components/Text/index'
import Button from '../../components/Button/index'

import { useNavigate } from "react-router";

export default function Home() {

    const navigate = useNavigate()

    return (
        <div className={`w-dvw h-dvh flex flex-col items-center justify-start bg-primary`}>
            <Background />
            <Title title={'Vamos Participar'} />
            <Text text={'crie seu personagem e participe do jogo'} /> 
            <Button text={"Participar"} onClick={() => {
                navigate('/perfil')
            }} />
        </div>
    )
}

