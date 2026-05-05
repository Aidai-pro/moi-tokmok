import { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/Common/SearchBar';

const PoliceHealthPage = () => {
  const [search, setSearch] = useState('');

  const contacts = [
    // Милиция
    { id: 1, category: ' Милиция', name: 'Дежурная часть', phone: '102', hours: 'круглосуточно', address: 'ул. Ленина, 10', chief: 'Подполковник Садыков А.К.' },
    { id: 2, category: ' Милиция', name: 'Начальник УВД', phone: '+996 312 123456', hours: '09:00 - 18:00', address: 'ул. Ленина, 10', chief: 'Полковник Исаев Б.М.' },
    { id: 3, category: ' Милиция', name: 'Участковый (Центр)', phone: '+996 700 123456', hours: '09:00 - 17:00', address: 'Участковый пункт №1', chief: 'Майор Асанова Ж.' },
    // Здоровье
    { id: 4, category: ' Здоровье', name: 'Скорая помощь', phone: '103', hours: 'круглосуточно', address: 'ул. Советская, 5', chief: 'Врач Керимбаев А.' },
    { id: 5, category: ' Здоровье', name: 'Главный врач', phone: '+996 312 789012', hours: '08:00 - 16:00', address: 'Городская больница', chief: 'Доктор Омурбекова Н.' },
    { id: 6, category: ' Здоровье', name: 'Регистратура', phone: '+996 312 345678', hours: '08:00 - 19:00', address: 'ул. Ленина, 25', chief: 'Справки и запись' },
    { id: 7, category: ' Здоровье', name: 'Круглосуточная аптека', phone: '+996 555 987654', hours: '24/7', address: 'ул. Пушкина, 15', chief: 'Дежурный фармацевт' },
  ];

  const filteredContacts = contacts.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-btn">← Назад</Link>
        <h1> Милиция &  Здоровье</h1>
      </div>

      <div className="page-content">
        <SearchBar 
          value={search} 
          onChange={setSearch} 
          placeholder="Поиск по контактам..." 
        />

        {filteredContacts.length === 0 && (
          <div className="empty-state">
            <p> Контакт не найден</p>
          </div>
        )}

        {filteredContacts.map(item => (
          <div key={item.id} className="contact-card">
            <h3>{item.category}</h3>
            <p><strong>{item.name}</strong></p>
            <p><strong>Телефон:</strong> <a href={`tel:${item.phone}`}>{item.phone}</a></p>
            <p><strong> Часы работы:</strong> {item.hours}</p>
            <p><strong> Адрес:</strong> {item.address}</p>
            {item.chief && <p><strong> Руководитель:</strong> {item.chief}</p>}
          </div>
        ))}

        <div className="info-box">
          <h4> Экстренные номера</h4>
          <p>Милиция: <strong>102</strong> | Скорая: <strong>103</strong></p>
        </div>
      </div>
    </div>
  );
};

export default PoliceHealthPage;