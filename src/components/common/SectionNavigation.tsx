import type { PageSection } from '../../types/section'
import { useActiveSection } from '../../hooks/useActiveSection'

interface SectionNavigationProps {
    sections: PageSection[]
}

function SectionNavigation({ sections }: SectionNavigationProps) {
    const activeSection = useActiveSection(sections)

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
                            aria-current={
                                activeSection === section.id
                                    ? 'location'
                                    : undefined
                            }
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