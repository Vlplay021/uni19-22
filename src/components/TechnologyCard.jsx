import './TechnologyCard.css'

function TechnologyCard({ technology, onStatusChange, onNotesChange }) {
  const { id, title, description, status, notes } = technology

  const handleStatusChange = () => {
    const statusOrder = ['not-started', 'in-progress', 'completed']
    const currentIndex = statusOrder.indexOf(status)
    const nextIndex = (currentIndex + 1) % statusOrder.length
    onStatusChange(id, statusOrder[nextIndex])
  }

  const handleNotesChange = (e) => {
    onNotesChange(id, e.target.value)
  }

  return (
    <div className={`technology-card status-${status}`} onClick={handleStatusChange}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="status-indicator">
        Статус: {status === 'not-started' ? 'Не начат' : status === 'in-progress' ? 'В процессе' : 'Завершено'}
      </div>
      <div className="notes-section">
        <h4>Мои заметки:</h4>
        <textarea
          value={notes}
          onChange={handleNotesChange}
          placeholder="Записывайте сюда важные моменты..."
          rows="3"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="notes-hint">
          {notes.length > 0 ? `Заметка сохранена (${notes.length} символов)` : 'Добавьте заметку'}
        </div>
      </div>
    </div>
  )
}

export default TechnologyCard