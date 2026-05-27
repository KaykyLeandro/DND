import Image from "next/image";

export default function SheetHead() {
    return (
        <div className="flex flex-col items-center gap-3 p-5">
            <Image src={"https://rpgportrait.app/assets/elf-sorcerer-Cx74V_VI.png"}
                alt={"Foto do personagem"}
                width={100}
                height={100}
                className="rounded-full w-40"
            />
            <h1 className="text-4xl font-bold text-center m-10">Aghata</h1>

            <div className="flex flex-row gap-2 w-full justify-stretch">

                <div className="p-2 border-2 border-foreground grow">
                    <p className="text-sm opacity-50 m-2">Raça</p>
                    <select className="font-bold cursor-pointer">
                        <option value="" disabled>Selecione uma Opção</option>
                        <option value="Warrior">Guerreiro</option>
                        <option value="Knight">Cavaleiro</option>
                        <option value="Monk">Monge</option>
                    </select>
                </div>

                <div className="p-2 border-2 border-foreground text-2xl items-center">
                    <p className="text-sm opacity-50 m-2">Nível</p>
                    <div className="flex flex-row gap-3 &>button]:cursor-pointer [&>button]:w-7 [&>button]:h-7 [&>button]:border-foreground [&>button]:border-2 [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:opacity-80">
                        <button>-</button>
                        <p>7</p>
                        <button>+</button>
                    </div>
                </div>
            </div>

            <div className="p-2 border-2 border-foreground w-full">
                <p className="text-sm opacity-50">Alinhamento</p>
                <select className="font-bold cursor-pointer">
                    <option value="" disabled>Selecione uma Opção</option>
                    <option value="Warrior">Guerreiro</option>
                    <option value="Knight">Cavaleiro</option>
                    <option value="Monk">Monge</option>
                </select>
            </div>

            <div className="p-2 border-2 border-foreground w-full">
                <p className="text-sm opacity-50">Passado</p>
                <select className="font-bold cursor-pointer">
                    <option value="" disabled>Selecione uma Opção</option>
                    <option value="Warrior">Guerreiro</option>
                    <option value="Knight">Cavaleiro</option>
                    <option value="Monk">Monge</option>
                </select>
            </div>
        </div>
    );
}