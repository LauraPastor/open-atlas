import type { PageSection } from '../../types/section'
import { useEffect, useState } from 'react'

interface SectionNavigationProps {
    sections: PageSection[]
}

function SectionNavigation({ sections }: SectionNavigationProps) {

    const [activeSection, setActiveSection] = useState<string | null>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id)
                    }
                })
            },
            {
                rootMargin: '-25% 0px -65% 0px',
                threshold: 0,
            },
        )

        sections.forEach((section) => {
            const element = document.getElementById(section.id)

            if (element) {
                observer.observe(element)
            }
        })

        return () => observer.disconnect()
    }, [sections])
    if (sections.length === 0) return null
    return (
        <nav
            aria-label="Page sections"
            className="border-y border-line py-4 sticky top-20 z-30 bg-paper"
        >
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {sections.map((section) => (
                    <li key={section.id}>
                        <a
                            href={`#${section.id}`}
                            aria-current={activeSection === section.id ? 'location' : undefined}
                            className={`text-sm transition-colors ${activeSection === section.id
                                    ? 'text-accent font-semibold'
                                    : 'text-muted hover:text-accent'
                                }`}
                        >
                            {section.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default SectionNavigation