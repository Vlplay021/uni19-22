import ProgressBar from './ProgressBar';

function ProgressHeader({ technologies }) {
  const total = technologies.length;
  const completed = technologies.filter(tech => tech.status === 'completed').length;
  const inProgress = technologies.filter(tech => tech.status === 'in-progress').length;
  const notStarted = technologies.filter(tech => tech.status === 'not-started').length;
  
  const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getCategoryStats = () => {
    const categories = {};
    technologies.forEach(tech => {
      if (!categories[tech.category]) {
        categories[tech.category] = { total: 0, completed: 0 };
      }
      categories[tech.category].total++;
      if (tech.status === 'completed') {
        categories[tech.category].completed++;
      }
    });
    return categories;
  };

  const categoryStats = getCategoryStats();

  return (
    <div className="progress-header">
      <h2>Статистика прогресса</h2>
      
      <ProgressBar
        progress={progressPercentage}
        label="Общий прогресс"
        color="#4CAF50"
        animated={true}
        height={25}
      />

      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Всего технологий</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{completed}</span>
          <span className="stat-label">Изучено</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{inProgress}</span>
          <span className="stat-label">В процессе</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{notStarted}</span>
          <span className="stat-label">Не начато</span>
        </div>
      </div>

      <div className="category-stats">
        <h3>Прогресс по категориям</h3>
        {Object.entries(categoryStats).map(([category, stats]) => {
          const percentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
          return (
            <div key={category} className="category-item">
              <span className="category-name">{category}</span>
              <ProgressBar
                progress={percentage}
                height={12}
                showPercentage={true}
                color={category === 'frontend' ? '#2196F3' : '#FF9800'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProgressHeader;