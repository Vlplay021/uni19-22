import { useState } from 'react'
import Modal from './Modal'

function QuickActions({ onMarkAllCompleted, onResetAll, technologies, pickRandomTechnology }) {
  const [showExportModal, setShowExportModal] = useState(false)
  const [showRandomTechModal, setShowRandomTechModal] = useState(false)
  const [selectedRandomTech, setSelectedRandomTech] = useState(null)

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      technologies: technologies
    }
    const dataStr = JSON.stringify(data, null, 2)
    console.log('Данные для экспорта:', dataStr)
    setShowExportModal(true)
  }

  const handleRandomTechnology = () => {
    const randomTech = pickRandomTechnology()
    if (randomTech) {
      setSelectedRandomTech(randomTech)
      setShowRandomTechModal(true)
    }
  }

  return (
    <div className="quick-actions">
      <h3>Быстрые действия</h3>
      <div className="action-buttons">
        <button onClick={onMarkAllCompleted} className="btn btn-success">
          ☑ Отметить все как выполненные
        </button>
        <button onClick={onResetAll} className="btn btn-warning">
          ☒ Сбросить все статусы
        </button>
        {/* НОВАЯ КНОПКА */}
        <button onClick={handleRandomTechnology} className="btn btn-primary">
          🎯 Выбрать следующую технологию
        </button>
        <button onClick={handleExport} className="btn btn-info">
          📤 Экспорт данных
        </button>
      </div>

      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Экспорт данных"
      >
        <p>Данные успешно подготовлены для экспорта!</p>
        <p>Проверьте консоль разработчика для просмотра данных.</p>
        <button className="btn btn-info" onClick={() => setShowExportModal(false)}>
          Закрыть
        </button>
      </Modal>

      {/* НОВОЕ МОДАЛЬНОЕ ОКНО ДЛЯ СЛУЧАЙНОЙ ТЕХНОЛОГИИ */}
      <Modal
        isOpen={showRandomTechModal}
        onClose={() => setShowRandomTechModal(false)}
        title="🎉 Следующая технология для изучения"
      >
        {selectedRandomTech && (
          <div className="random-tech-modal">
            <div className="random-tech-header">
              <h3 style={{ color: '#2196F3' }}>{selectedRandomTech.title}</h3>
              <span className="category-badge">{selectedRandomTech.category}</span>
            </div>
            <p><strong>Описание:</strong> {selectedRandomTech.description}</p>
            <p><strong>Статус:</strong> <span className="status-in-progress-text">В процессе изучения</span></p>
            <div className="modal-actions">
              <button 
                className="btn btn-success"
                onClick={() => {
                  // При клике на "Начать изучать" просто закрываем модалку
                  // (статус уже был изменён на "in-progress")
                  setShowRandomTechModal(false)
                }}
              >
                🚀 Начать изучать
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowRandomTechModal(false)}
              >
                Закрыть
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default QuickActions