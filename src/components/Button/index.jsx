export default function Button({ text, onClick }) {
    return (
        <div
            className={`w-[80%] bg-terciary text-center py-3 absolute bottom-0 mb-6`}
            onClick={() => onClick()}
        >
            <p className={`text-2xl`}>{text}</p>
            <div className={`absolute top-0 left-0 w-3 h-[20%] bg-secondary`} />
            <div className={`absolute bottom-0 left-0 w-3 h-[20%] bg-secondary`} />
            <div className={`absolute top-0 right-0 w-3 h-[20%] bg-secondary`} />
            <div className={`absolute bottom-0 right-0 w-3 h-[20%] bg-secondary`} />
        </div>
    )
}