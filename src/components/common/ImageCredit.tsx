import type { ImageAttribution } from '../../types/imageAttribution'

interface ImageCreditProps {
    attribution?: ImageAttribution
}

function ImageCredit({ attribution }: ImageCreditProps) {
    if (!attribution) return null

    return (
        <figcaption className="text-xs text-muted leading-relaxed px-4 py-2">
            Image: {attribution.author}
            {' · '}

            <a
                href={attribution.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent underline"
            >
                {attribution.source}
            </a>

            {' · '}

            {attribution.licenseUrl ? (
                <a
                    href={attribution.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent underline"
                >
                    {attribution.license}
                </a>
            ) : (
                attribution.license
            )}
        </figcaption>
    )
}

export default ImageCredit