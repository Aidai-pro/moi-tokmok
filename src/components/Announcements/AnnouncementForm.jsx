import { useState } from 'react';

const AnnouncementForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [body, setBody] = useState(initialData?.body || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      onSubmit({ title, body });
      setTitle('');
      setBody('');
    }
  };

  return (
    <div className="form-container">
      <h3>{initialData ? '✏️ Редактировать' : '➕ Новое объявление'}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
          required
        />
        <textarea
          placeholder="Текст объявления"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="form-textarea"
          rows="3"
          required
        />
        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            {initialData ? '💾 Сохранить' : '➕ Добавить'}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn-cancel">
              ❌ Отмена
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AnnouncementForm;