export default function CheckboxOpt({ name, result }: { name: string, result?: string }) {
    return (
        <label className="flex w-full flex-row gap-2 items-center justify-between">
            <div className="flex flex-row gap-4 items-center">
                <input type="checkbox" className="appearance-none rounded-full border-4 border-foreground size-6 bg-foreground checked:bg-background" />
                <span>{name}</span>
            </div>

            <span className="w-13 text-center font-bold bg-foreground/5 rounded text-foreground/90">{result && result}</span>
        </label>
    )
}