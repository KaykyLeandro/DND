export default function Attribute() {
    return (
        <div className="relative w-30 h-30 border-2 border-solid border-foreground p-2 flex flex-col justify-center items-center rounded-md">
            <p className="font-bold">
                Carisma
            </p>
            <p className="text-5xl">
                20
            </p>
            <div>
                +5
            </div>

            <button className="absolute text-sm p-1 bg-foreground text-background -bottom-2 -right-2 rounded">Editar</button>
        </div>
    );
}