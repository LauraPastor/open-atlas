import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { subjects } from '../../data/subjects'

function ExploreMenu() {
    const { t } = useTranslation()

    const [isOpen, setIsOpen] = useState(false)

    const menuRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!isOpen) return

        function handleClickOutside(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !menuRef.current?.contains(event.target)
            ) {
                setIsOpen(false)
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setIsOpen(false)
                buttonRef.current?.focus()
            }
        }

        document.addEventListener('pointerdown', handleClickOutside)
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('pointerdown', handleClickOutside)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    return (
        <div
            ref={menuRef}
            className="relative"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsOpen(false)
                }
            }}
        >
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
                aria-controls="explore-dropdown"
                className="flex items-center gap-2 cursor-pointer hover:text-accent transition-colors"
            >
                {t('navigation.explore')}

                <span
                    aria-hidden="true"
                    className={`text-xs transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                >
                    ▼
                </span>
            </button>

            <div
                id="explore-dropdown"
                hidden={!isOpen}
                className="absolute top-full left-0 mt-4 w-72 bg-paper border border-line shadow-lg p-2 z-50"
            >
                {subjects.map((subject) =>
                    subject.available ? (
                        <NavLink
                            key={subject.id}
                            to={subject.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `block px-4 py-3 transition-colors ${isActive
                                    ? 'text-accent'
                                    : 'hover:bg-line'
                                }`
                            }
                        >
                            {t(`subjects.${subject.id}.title`)}
                        </NavLink>
                    ) : (
                        <div
                            key={subject.id}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-muted"
                        >
                            <span>
                                {t(`subjects.${subject.id}.title`)}
                            </span>

                            <span className="text-[10px]">
                                {t('subjects.comingSoon')}
                            </span>
                        </div>
                    )
                )}
            </div>
        </div>
    )
}

export default ExploreMenu