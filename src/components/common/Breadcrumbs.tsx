import { Link } from 'react-router'

interface BreadcrumbItem {
    label: string
    path?: string
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[]
}

function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">

                {items.map((item, index) => {
                    const isLast = index === items.length - 1

                    return (
                        <li
                            key={index}
                            className="flex items-center gap-2"
                        >
                            {index > 0 && (
                                <span aria-hidden="true">/</span>
                            )}

                            {!isLast && item.path ? (
                                <Link
                                    to={item.path}
                                    className="hover:text-accent transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={isLast ? 'page' : undefined}
                                    className={isLast ? 'text-ink' : ''}
                                >
                                    {item.label}
                                </span>
                            )}
                        </li>
                    )
                })}

            </ol>
        </nav>
    )
}

export default Breadcrumbs