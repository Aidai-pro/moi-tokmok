import { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/Common/SearchBar';

const UtilitiesPage = () => {
  const [search, setSearch] = useState('');

  const contacts = [
    { id: 1, category: ' Газ', name: 'Аварийная газовая служба', phone: '104', hours: 'круглосуточно', address: 'ул. Газпром, 1', chief: 'Диспетчер' },
    { id: 2, category: ' Газ', name: 'Главный инженер', phone: '+996 312 111111', hours: '09:00 - 18:00', address: 'ул. Газпром, 1', chief: 'Кубанычбек уулу А.' },
    { id: 3, category: ' Газ', name: 'Отдел оплаты', phone: '+996 312 222222', hours: '09:00 - 17:00', address: 'ул. Чуй, 50', chief: 'Касса и абоненты' },
    { id: 4, category: ' Свет', name: 'Аварийная служба', phone: '+996 312 333333', hours: 'круглосуточно', address: 'ул. Энергетиков, 5', chief: 'Диспетчер' },
    { id: 5, category: ' Свет', name: 'Начальник РЭС', phone: '+996 550 444444', hours: '09:00 - 18:00', address: 'ул. Энергетиков, 5', chief: 'Токтосунов М.' },
    { id: 6, category: ' Свет', name: 'Отключения света', phone: '+996 312 555555', hours: 'круглосуточно', address: 'Справочная служба', chief: 'Информация по отключениям' },
  ];

  const filtered = contacts.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-btn">← Назад</Link>
        <h1> Газ и Свет</h1>
      </div>

      <div className="page-content">
        <SearchBar 
          value={search} 
          onChange={setSearch} 
          placeholder="Поиск контактов..." 
        />

        {filtered.length === 0 && (
          <div className="empty-state">
            <p> Не найдено</p>
          </div>
        )}

        {filtered.map(item => (
          <div key={item.id} className="contact-card">
            <h3>{item.category}</h3>
            <p><strong>{item.name}</strong></p>
            <p><strong> Телефон:</strong> <a href={`tel:${item.phone}`}>{item.phone}</a></p>
            <p><strong> Часы:</strong> {item.hours}</p>
            <p><strong> Адрес:</strong> {item.address}</p>
          </div>
        ))}

        <div className="info-box">
          <h4> Аварийные номера</h4>
          <p>Газ: <strong>104</strong> | Свет: <strong>+996 312 333333</strong></p>
          <p>При запахе газа немедленно звоните 104!</p>
        </div>
      </div>
    </div>
  );
};

export default UtilitiesPage;