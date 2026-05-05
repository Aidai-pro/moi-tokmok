import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchAnnouncements, 
  addAnnouncement, 
  updateAnnouncement, 
  deleteAnnouncement 
} from '../redux/slices/announcementsSlice';
import Loader from '../components/Common/Loader';
import ErrorMessage from '../components/Common/ErrorMessage';
import SearchBar from '../components/Common/SearchBar';
import AnnouncementForm from '../components/Announcements/AnnouncementForm';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.announcements);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchAnnouncements());
  }, [dispatch]);

  const handleAdd = async (newAnnouncement) => {
    await dispatch(addAnnouncement(newAnnouncement));
    setShowForm(false);
  };

  const handleUpdate = async (updatedData) => {
    await dispatch(updateAnnouncement({ id: editingItem.id, ...updatedData }));
    setEditingItem(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Удалить объявление?')) {
      dispatch(deleteAnnouncement(id));
    }
  };

  const filteredAnnouncements = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="home-page">
      <header className="header">
        <h1> Moi Tokmok</h1>
        <p>Твой городской помощник</p>
      </header>

      <div className="quick-buttons">
        <Link to="/transport" className="btn btn-blue"> Транспорт</Link>
        <Link to="/police-health" className="btn btn-red"> Милиция + Здоровье</Link>
        <Link to="/utilities" className="btn btn-orange"> Газ / Свет</Link>
        <Link to="/eco-sos" className="btn btn-green"> Экология + SOS</Link>
      </div>

      <section className="announcements">
        <div className="announcements-header">
          <h2> Городские объявления</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn-add">
            {showForm ? ' Закрыть' : '+ Добавить объявление'}
          </button>
        </div>

        {showForm && (
          <AnnouncementForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        )}

        <SearchBar value={search} onChange={setSearch} placeholder="Поиск объявлений..." />

        {filteredAnnouncements.length === 0 && search && (
          <div className="empty-state">
            <p> Ничего не найдено</p>
          </div>
        )}

        <div className="announcement-list">
          {filteredAnnouncements.map((item) => (
            <div key={item.id} className="announcement-card">
              {editingItem?.id === item.id ? (
                <AnnouncementForm
                  onSubmit={handleUpdate}
                  initialData={editingItem}
                  onCancel={() => setEditingItem(null)}
                />
              ) : (
                <>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <div className="card-footer">
                    <small> {item.date}</small>
                    <div className="card-actions">
                      <button onClick={() => setEditingItem(item)} className="btn-edit">
                        edit
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="btn-delete">
                        delete
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;