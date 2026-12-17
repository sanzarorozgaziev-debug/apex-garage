import { useState } from 'react' ;

const CARS = [
  { id: 1, name: 'Dodge Challenger SRT Hellcat', hp: 717, category: 'Muscle', tag: 'V8 Supercharged', zeroToHundred: '3.6 сек', drive: 'RWD' },
  { id: 2, name: 'Mercedes-Benz CLS 55 AMG', hp: 476, category: 'German', tag: 'V8 Kompressor', zeroToHundrerd: '4.5сек', drive: 'RWD' },
  { id: 3, name: '1969 Dodge Charger R/T', hp: 425, category: 'Muscle', tag: '426 HEMI', zeroToHundred: '5.5сек', drive: 'RWD' },
  { id: 4, name: 'BMW M3 E46', hp: 343, category: 'German', tag: 'Inline-6', zeroToHundred: '5.1сек', drive: 'RWD' },
  { id: 6, name: 'Chevrolet Corvette C6 Z06', hp: 505, category: 'Muscle', tag: '7.0L LS7 V8', zeroToHundred: '3.7сек', drive: 'RWD' },
  { id: 7, name: 'Cadillac CT5-V Blackwing', hp: 668, category: 'Muscle', tag: '6.2L Supercharged', zeroToHundred: '3.4сек', drive: 'RWD' },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [selectedCar, setSelectedCar] = useState('null');

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorite(favorites.filter((item) => item !== id));
    } else {
      setfavorites([...favorites, id]);
    }
  };

  const filteredCars = CARS.filter((car) => {
    const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = 
      category === 'All' ||
      (category === 'Favorites' ? favorites.includes(car.id) : car.category === category);
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#09090b', color: '#f4f4f5', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#ec4899', marginTop: 0 }}>APEX // GARAGE</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Поиск модели..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #3f3f46', background: '#18181b', color: '#fff', marginRight: '10px' }}
        />

        {['All', 'Muscle', 'German', 'Favorites'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: '10px 14px',
              marginRight: '6px',
              borderRadius: '8px',
              border: '1px solid #ec4899',
              background: category === cat ? '#ec4899' : '#18181b',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            {cat === 'Favorites' ? 'Favorites (${favorites.length})' : cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '12px', maxWidth: '500px' }}>
        {filteredCars.map((car) => {
          const isFav = favorites.includes(car.id);
          return (
            <div
              key={car.id}
              onClick={() => setSelectedCar(car)}
              style={{
                background: '#18181b',
                border: isFav ? '1px solid #ec4899' : '1px solid #27272a',
                borderRadius: '10px',
                padding: '14px',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{car.name}</strong>
                <span style={{ color: '#a1a1aa', fontSize: '14px' }}>
                  {car.category} | {car.tag}
                </span>

                <button
                  onClick={(e) => toggleFavorite(e, car.id)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    border: '1px solid #3f3f46',
                    background: isFav ? '#ec4899' : '#27272a',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >

                  {isFav? 'В гараже' : '+ В гараж'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedCar && (
        <div
          onClick={(e) => e.stopPropgation()}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#18181b',
              border: '1px solid #ec4899',
              borderRadius: '12pz',
              padding: '24px',
              width: '340px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '20px' }}>{selectedCar.name}</h2>
              <button
                onClick={() => setSelectedCar(null)}
                style={{ background: 'transparent', border: 'none', color: '#ec4899', fontSize: '18px', cursor: 'pointer' }}
              >
                X
              </button>
            </div>

            <p style={{ color: '#a1a1aa', marginTop: '14px' }}>Двигатель: <strong style={{ color: '#fff' }}>{selectedCar.tag}</strong></p>
            <p style={{ color: '#a1a1aa' }}>Мощность: <strong style={{ color: '#ec4899' }}>{selectedCar.hp} HP</strong></p>
            <p style={{ color: '#cacaca' }}>Разгон 0-100: <strong style={{ color: '#fff' }}>{selectedCar.zeroToHundred}</strong></p>
            <p style={{ color: '#a1a1aa' }}>Привод: <strong style={{ color: '#fff' }}>{selectedCar.drive}</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}