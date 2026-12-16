import { useTranslation } from 'react-i18next'
import { subjects } from '../../data/subjects'
import SectionHeading from '../common/SectionHeading'
import SubjectCard from './SubjectCard'

function SubjectGrid() {
    const { t } = useTranslation()

    return (
        <section
            id="subjects"
            className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 scroll-mt-24"
        >

            <SectionHeading
                eyebrow={t('subjects.eyebrow')}
                title={t('subjects.title')}
                description={t('subjects.description')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">

                {subjects.map((subject) => (
                    <SubjectCard
                        key={subject.id}
                        subject={subject}
                    />
                ))}

            </div>

        </section>
    )
}

export default SubjectGrid