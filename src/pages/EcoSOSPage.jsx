import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const EcoSOSPage = () => {
  const [activeTab, setActiveTab] = useState('ecology');

  const garbageSchedule = [
    { day: 'Понедельник', zones: ['Центр', 'ул. Ленина', 'ул. Советская'] },
    { day: 'Вторник', zones: ['Микрорайон', 'Восточная часть'] },
    { day: 'Среда', zones: ['Западная часть', 'ул. Пушкина'] },
    { day: 'Четверг', zones: ['Центр', 'Рынок', 'Вокзал'] },
    { day: 'Пятница', zones: ['Микрорайон', 'Новые дома'] },
    { day: 'Суббота', zones: ['Южная часть', 'Промзона'] },
    { day: 'Воскресенье', zones: ['Экстренный вывоз', 'Заявка по телефону'] },
  ];

  const ecoContacts = [
    { name: 'Начальник отдела экологии', phone: '+996 550 666666', hours: '09:00 - 18:00' },
    { name: 'Диспетчер по вывозу мусора', phone: '+996 700 777777', hours: '08:00 - 20:00' },
    { name: 'Жалобы на свалки', phone: '+996 312 888888', hours: '09:00 - 17:00' },
  ];

  const sosContacts = [
    { name: 'Кризисный центр (насилие)', phone: '+996 555 000111', hours: 'круглосуточно', note: 'Анонимно' },
    { name: 'Детский телефон доверия', phone: '111', hours: 'круглосуточно', note: 'Для детей и родителей' },
    { name: 'Психологическая помощь', phone: '+996 550 111222', hours: '10:00 - 22:00', note: 'Бесплатно' },
    { name: 'Центр помощи женщинам', phone: '+996 700 222333', hours: '09:00 - 20:00', note: 'Конфиденциально' },
    { name: 'Горячая линия Минздрава', phone: '112', hours: 'круглосуточно', note: 'Медицинская помощь' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/" className="back-btn">← Назад</Link>
        <h1>Экология & SOS</h1>
      </div>

      <div className="tabs">
        <button className={activeTab === 'ecology' ? 'tab active' : 'tab'} onClick={() => setActiveTab('ecology')}>
          Экология
        </button>
        <button className={activeTab === 'sos' ? 'tab active' : 'tab'} onClick={() => setActiveTab('sos')}>
          SOS
        </button>
      </div>

      <div className="page-content">
        {activeTab === 'ecology' ? (
          <>
            <div className="section">
              <h2>График вывоза мусора</h2>
              {garbageSchedule.map((item, idx) => (
                <div key={idx} className="schedule-item">
                  <strong> {item.day}:</strong> {item.zones.join(', ')}
                </div>
              ))}
            </div>

            <div className="section">
              <h2>Контакты экологии</h2>
              {ecoContacts.map((contact, idx) => (
                <div key={idx} className="contact-card">
                  <p><strong>{contact.name}</strong></p>
                  <p><a href={`tel:${contact.phone}`}>{contact.phone}</a> | {contact.hours}</p>
                </div>
              ))}
            </div>

            <div className="info-box">
              <h4> Раздельный сбор</h4>
              <p>Принимают пластик и стекло: ул. Зеленая, 15 (ежедневно 10:00-17:00)</p>
            </div>
          </>
        ) : (
          <>
            <div className="sos-warning">
              <h2>Экстренная помощь</h2>
              <p>Если вы в опасности — немедленно звоните!</p>
            </div>

            {sosContacts.map((contact, idx) => (
              <div key={idx} className="contact-card sos-card">
                <h3> {contact.name}</h3>
                <p><strong> Телефон:</strong> <a href={`tel:${contact.phone}`} className="sos-phone">{contact.phone}</a></p>
                <p><strong> Часы:</strong> {contact.hours}</p>
                <p><strong>ℹ {contact.note}</strong></p>
              </div>
            ))}

            <div className="info-box">
              <h4> Помни!</h4>
              <p>Общий номер экстренных служб: <strong>112</strong></p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EcoSOSPage;