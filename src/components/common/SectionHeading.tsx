interface SectionHeadingProps {
    eyebrow?: string
    title: string
    description?: string
}

function SectionHeading({
    eyebrow,
    title,
    description,
}: SectionHeadingProps) {
    return (
        <header className="mb-12">

            {eyebrow && (
                <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
                    {eyebrow}
                </span>
            )}

            <h2 className="font-display text-4xl md:text-5xl mt-4">
                {title}
            </h2>

            {description && (
                <p className="text-muted text-lg leading-relaxed max-w-2xl mt-4">
                    {description}
                </p>
            )}

        </header>
    )
}

export default SectionHeading