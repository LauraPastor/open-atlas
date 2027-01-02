import { useState } from 'react';
import type { Deity } from '../../../types/mythology';
import DeityCard from './DeityCard';

interface DeityGalleryProps {
  deities: Deity[];
  searchable?: boolean;
}

function DeityGallery({ deities, searchable = false}: DeityGalleryProps) {
  const [searchDeities, setSearchDeities] = useState('');
  const [selectedTradition, setSelectedTradition] = useState('all');

  const normalizedSearch = searchDeities.trim().toLowerCase();

  const filteredDeities = deities.filter((deity) => {
    const matchesSearch =
      !searchable ||
      deity.name.toLowerCase().includes(normalizedSearch) ||
      deity.domain.toLowerCase().includes(normalizedSearch) ||
      deity.alternativeNames?.some((name) =>
        name.toLowerCase().includes(normalizedSearch),
      ) ||
      deity.description.toLowerCase().includes(normalizedSearch) ||
      deity.symbols.some((symbol) =>
        symbol.toLowerCase().includes(normalizedSearch),
      );

    const matchesTradition =
      selectedTradition === 'all' ||
      (deity.traditions?.includes(selectedTradition) ?? false);

    return matchesSearch && matchesTradition;
  });
  const availableTraditions = Array.from(
    new Set(deities.flatMap((deity) => deity.traditions ?? [])),
  ).sort((a, b) => a.localeCompare(b));

  return (
    <div className='space-y-6'>
        {(searchable || availableTraditions.length > 1) && (
      <div className='flex flex-wrap gap-4'>
        
          <label className='flex flex-col gap-2 max-w-sm'>
            <span className='text-sm text-muted'>Search the pantheon</span>

            <input
              type='search'
              placeholder='Search deities...'
              value={searchDeities}
              onChange={(e) => setSearchDeities(e.target.value)}
              className='border border-line bg-paper p-3'
            />
          </label>
     
        {availableTraditions.length > 1 && (
          <label className='flex flex-col gap-2 max-w-xs'>
            <span className='text-sm text-muted'>Filter by tradition</span>

            <select
              value={selectedTradition}
              onChange={(e) => setSelectedTradition(e.target.value)}
              className='border border-line bg-paper p-3'>
              <option value='all'>All traditions</option>

              {availableTraditions.map((tradition) => (
                <option key={tradition} value={tradition}>
                  {tradition}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    )}
      {filteredDeities.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filteredDeities.map((deity) => (
            <DeityCard key={deity.id} deity={deity} />
          ))}
        </div>
      ) : (
        <p className='text-muted'>No deities match your filters.</p>
      )}
    </div>
  );
}

export default DeityGallery;
