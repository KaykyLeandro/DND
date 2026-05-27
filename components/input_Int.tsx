export default function IntInput({title}:{title:string}){
    return(
        <div className="relative p-2 border-solid grow border-foreground border-2 flex flex-col gap-1 pt-10">
            <p className="font-bold text-wrap w-full left-1 top-1 text-sm opacity-50 absolute">{title}</p>
            <p className="text-center text-3xl">14</p>
        </div>
    )
}