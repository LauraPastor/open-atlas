import type { Reference } from '../../../types/reference';
import ReferenceCard from './ReferenceCard';

interface ReferenceListProps {
    references: Reference[];
}


function ReferenceList({ references }: ReferenceListProps) {
    const referenceGroups = [
        {
            title: 'Online Resources',
            items: references.filter(
                (reference) => reference.category !== 'book',
            ),
        },
        {
            title: 'Recommended Reading',
            items: references.filter(
                (reference) => reference.category === 'book',
            ),
        },
    ]

    return (
        <div className="space-y-8">
            {referenceGroups
                .filter((group) => group.items.length > 0)
                .map((group) => (
                    <section key={group.title}>
                        <h3 className="font-display text-2xl mb-4">
                            {group.title}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {group.items.map((reference) => (
                                <ReferenceCard
                                    key={reference.id}
                                    reference={reference}
                                />
                            ))}
                        </div>
                    </section>
                ))}
        </div>
    );

}

export default ReferenceList;