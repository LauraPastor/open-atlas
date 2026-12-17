import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import type { SubjectOverview } from '../../types/subject'

import Breadcrumbs from '../common/Breadcrumbs'
import SectionHeading from '../common/SectionHeading'
import SubjectHero from '../educational/SubjectHero'

interface SubjectLayoutProps {
    overview: SubjectOverview
    children: ReactNode
}

function SubjectLayout({
    overview,
    children,
}: SubjectLayoutProps) {
    const { t } = useTranslation()

    return (
        <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8">

            <Breadcrumbs
                items={[
                    {
                        label: t('navigation.home'),
                        path: '/',
                    },
                    {
                        label: overview.title,
                    },
                ]}
            />

            <SubjectHero overview={overview} />

            <section className="border-t border-line py-12">

                <SectionHeading
                    title={t('common.introduction')}
                />

                <p className="text-lg leading-relaxed text-muted max-w-3xl">
                    {overview.introduction}
                </p>

            </section>

            <div className="space-y-20 pb-16">
                {children}
            </div>

        </main>
    )
}

export default SubjectLayout