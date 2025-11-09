export default function SelectPerson({ img, onClick, selected }) {
    return (
        <div
            className={`w-[150px] h-[150px] p-1 text-center mb-6 relative ${selected == true ? 'bg-quartenary' : 'bg-terciary'}`}
            onClick={() => {
                onClick()
            }}
            
        >
            <div
                className={`w-full h-full`}
                style={{ backgroundImage: `url('${img}')`, backgroundSize: 'cover', backgroundRepeat: "no-repeat" }}
            />

            <div className={`absolute top-0 left-0 w-[8%] h-[10%] bg-secondary`} />
            <div className={`absolute bottom-0 left-0 w-[8%] h-[10%] bg-secondary`} />
            <div className={`absolute top-0 right-0 w-[8%] h-[10%] bg-secondary`} />
            <div className={`absolute bottom-0 right-0 w-[8%] h-[10%] bg-secondary`} />
        </div>
    )
}