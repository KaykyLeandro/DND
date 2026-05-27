import IntInput from "@/components/input_Int";
import CustomSection from "@/components/section";

export default function Health() {
    return (
        <CustomSection title="Saúde">
            <div className="flex w-full flex-row gap-2 justify-stretch flex-1 basis-0">
                <IntInput title="Classe de Armadura" />
                <IntInput title="Iniciativa" />
                <IntInput title="Deslocamento" />
            </div>
            <div className="w-full pb-6">
                <h3>Pontos de Vida</h3>
                <div className="relative w-full h-10 bg-foreground opacity-50 border-2 border-foreground [&_button]:z-10 [&_button]:text-foreground [&_button]:absolute [&_button]:text-4xl [&_button]:size-11 [&_button]:rounded-full [&_button]:justify-center [&_button]:items-center [&_button]:bg-background [&_button]:top-5 [&_button]:border-2 [&_button]:border-foreground">
                    <div className="absolute left-0 top-0 h-full w-1/2 bg-red-500" />
                    <button className="left-3">
                        E
                    </button>
                    <button className="right-3">
                        +
                    </button>
                    <button className="right-20">
                        -
                    </button>
                    <div className="flex justify-center items-center w-full h-9 bg-red">
                        <p className="bg-foreground text-background z-10 px-3 rounded-sm">
                            15/30
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-2 justify-center [&>div]:flex [&>div]:flex-row [&>div]:gap-4 [&>div]:items-center [&>div]:justify-between [&>div>div]:flex [&>div>div]:flex-row [&>div>div]:gap-2 [&_input]:rounded-full [&_input]:appearance-none [&_input]:bg-foreground [&_input]:size-6 [&_input]:cursor-pointer [&_input]:border-2 [&_input]:border-foreground [&_input]:opacity-40 [&_input]:checked:opacity-80">
                <h3>Chances</h3>
                <div>
                    Sucessos
                    <div className="[&_input]:checked:bg-emerald-500">
                        <input type="checkbox" />
                        <input type="checkbox" />
                        <input type="checkbox" />
                    </div>

                </div>
                <div>
                    Falhas
                    <div className="[&_input]:checked:bg-red-500">
                        <input type="checkbox" />
                        <input type="checkbox" />
                        <input type="checkbox" />
                    </div>

                </div>
            </div>

            <div className="w-full">
                <h3>Incremento de vida</h3>
                <div className="w-full flex flex-row gap-5 justify-between items-center">

                    <div className="relative block p-1 w-fit border-2 border-foreground grow rounded-md">
                        <p className="text-sm opacity-50 w-fit">Dado de Vida</p>
                        <select className="cursor-pointer w-fit text-2xl">
                            <option value="" disabled>Dado

                            </option>
                            <option value="D6">D6</option>
                            <option value="D8">D8</option>
                            <option value="D10">D10</option>
                            <option value="D12">D12</option>
                        </select>
                    </div>

                    <button className="rounded-md p-3 bg-foreground text-background font-bold text-lg">
                        Incrementar
                    </button>
                </div>
            </div>
        </CustomSection>
    )
}