export default function CustomSection({ children, title }: { children: React.ReactNode, title: string }) {
    return (
        <section className="w-full flex flex-col gap-10 my-1 py-7 px-7 border-t-3 border-t-foreground/30 [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:opacity-80 [&_h3]:border-foreground/30 [&_h3]:border-b-2 [&_h3]:mb-2 [&_h3]:w-full [&_h3]:mt-1">
            <h2 className="text-4xl font-bold text-left mb-5">{title}</h2>

            {children}

        </section>
    )
}