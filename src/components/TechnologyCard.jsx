import { useState } from 'react';
import './TechnologyCard.css';

function TechnologyCard({ technology, onStatusChange, onNotesChange }) {
  const { id, title, description, status, notes } = technology;
  const [showNotes, setShowNotes] = useState(false);

  const handleStatusClick = () => {
    const statusOrder = ['not-started', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    onStatusChange(id, statusOrder[nextIndex]);
  };

  const handleNotesChange = (e) => {
    onNotesChange(id, e.target.value);
  };

  return (
    <div className={`technology-card status-${status}`} onClick={handleStatusClick}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <span className={`status-badge status-${status}`}>
          {status === 'not-started' && '⭕'}
          {status === 'in-progress' && '🔄'}
          {status === 'completed' && '✅'}
        </span>
      </div>
      
      <p className="card-description">{description}</p>
      
      <div className="card-actions">
        <button 
          className="notes-toggle"
          onClick={(e) => {
            e.stopPropagation();
            setShowNotes(!showNotes);
          }}
        >
          {showNotes ? '📕 Скрыть заметки' : '📝 Показать заметки'}
        </button>
      </div>

      {showNotes && (
        <div className="notes-section" onClick={(e) => e.stopPropagation()}>
          <textarea
            value={notes}
            onChange={handleNotesChange}
            placeholder="Записывайте сюда важные моменты..."
            rows="3"
            className="notes-textarea"
          />
          <div className="notes-hint">
            {notes.length > 0 
              ? `Заметка сохранена (${notes.length} символов)` 
              : 'Добавьте заметку'
            }
          </div>
        </div>
      )}
    </div>
  );
}

export default TechnologyCard;