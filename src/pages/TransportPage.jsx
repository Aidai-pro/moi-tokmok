import { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/Common/SearchBar';

const TransportPage = () => {
  const [search, setSearch] = useState('');

  const transportData = [
    { id: 1, route: '№1', hours: '06:00 - 22:00', path: 'Вокзал → Рынок → Больница → Микрорайон', phone: '+996 555 111111', dispatcher: 'Анна Петровна' },
    { id: 2, route: '№2', hours: '07:00 - 21:00', path: 'Автовокзал → ЦУМ → Парк → Школа №5', phone: '+996 555 222222', dispatcher: 'Иван Сергеевич' },
    { id: 3, route: '№5', hours: '06:30 - 20:30', path: 'Микрорайон → Дом Быта → Рынок → Вокзал', phone: '+996 555 333333', dispatcher: 'Мария Алексеевна' },
    { id: 4, route: '№7', hours: '07:30 - 19:00', path: 'Стройка → 8 Марта → Горбольница → Центр', phone: '+996 555 444444', dispatcher: 'Сергей Васильевич' },
    { id: 5, route: '№10', hours: '06:00 - 23:00', path: 'Ж/д вокзал → Улица Ленина → Парк → Аэропорт', phone: '+996 555 555555', dispatcher: 'Елена Дмитриевна' },
  ];

  const filteredTransport = transportData.filter(item =>
    item.route.toLowerCase().includes(search.toLowerCase()) ||
    item.path.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-btn">← Назад</Link>
        <h1> Городской транспорт</h1>
      </div>

      <div className="page-content">
        <SearchBar 
          value={search} 
          onChange={setSearch} 
          placeholder="Поиск по маршруту или пути..." 
        />

        {filteredTransport.length === 0 && (
          <div className="empty-state">
            <p> Маршрут не найден</p>
          </div>
        )}

        {filteredTransport.map(item => (
          <div key={item.id} className="contact-card">
            <h3> Маршрут {item.route}</h3>
            <p><strong> Время работы:</strong> {item.hours}</p>
            <p><strong> Маршрут:</strong> {item.path}</p>
            <p><strong> Диспетчер:</strong> {item.dispatcher}</p>
            <p><strong> Контакт:</strong> <a href={`tel:${item.phone}`}>{item.phone}</a></p>
          </div>
        ))}

        <div className="info-box">
          <h4> Важно!</h4>
          <p>По вопросам жалоб и предложений звоните в отдел транспорта: <strong>+996 312 123456</strong></p>
        </div>
      </div>
    </div>
  );
};

export default TransportPage;