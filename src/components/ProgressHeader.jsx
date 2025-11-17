import './ProgressHeader.css'

function ProgressHeader({ technologies }) {
  const total = technologies.length
  const completed = technologies.filter(tech => tech.status === 'completed').length
  const inProgress = technologies.filter(tech => tech.status === 'in-progress').length
  const notStarted = technologies.filter(tech => tech.status === 'not-started').length

  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="progress-header">
      <h2>Прогресс изучения</h2>
      <div className="stats">
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Всего технологий</span>
        </div>
        <div className="stat">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Изучено</span>
        </div>
        <div className="stat">
          <span className="stat-value">{inProgress}</span>
          <span className="stat-label">В процессе</span>
        </div>
        <div className="stat">
          <span className="stat-value">{notStarted}</span>
          <span className="stat-label">Не начато</span>
        </div>
        <div className="stat">
          <span className="stat-value">{percentage}%</span>
          <span className="stat-label">Прогресс</span>
        </div>
      </div>
    </div>
  )
}

export default ProgressHeader