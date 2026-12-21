import type { Reference } from '../../../types/reference'

interface ReferenceCardProps {
    reference: Reference
}

function ReferenceCard({ reference }: ReferenceCardProps) {
    return (
        <article className="border border-line p-6">
            <span className="text-xs uppercase tracking-wider text-accent">
                {reference.category}
            </span>

            <h3 className="font-display text-xl mt-2">
                {reference.title}
            </h3>

            <p className="text-sm text-muted mt-2">
                {reference.author}
                {reference.publicationYear
                    ? ` · ${reference.publicationYear}`
                    : ''}
            </p>

            <p className="text-sm leading-relaxed mt-4">
                {reference.description}
            </p>

            {reference.url && (
                <a
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-accent
                        hover:underline mt-4"
                >
                    Visit resource ↗
                </a>
            )}
        </article>
    )
}

export default ReferenceCard