import { useState } from 'react';
import useTechnologies from './hooks/useTechnologies';
import TechnologyCard from './components/TechnologyCard';
import ProgressBar from './components/ProgressBar';
import QuickActions from './components/QuickActions';
import ProgressHeader from './components/ProgressHeader';
import './App.css';

function App() {
  const { 
    technologies, 
    updateStatus, 
    updateNotes, 
    markAllCompleted, 
    resetAll,
    pickRandomTechnology,
    progress 
  } = useTechnologies();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTechnologies = technologies.filter(tech => {
    const matchesSearch = tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tech.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tech.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Трекер изучения технологий</h1>
        <ProgressBar
          progress={progress}
          label="Общий прогресс"
          color="#4CAF50"
          animated={true}
          height={20}
        />
      </header>

      <div className="app-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск технологий..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-results">Найдено: {filteredTechnologies.length}</span>
        </div>

        <div className="filter-controls">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Все статусы</option>
            <option value="not-started">Не начато</option>
            <option value="in-progress">В процессе</option>
            <option value="completed">Завершено</option>
          </select>
        </div>
      </div>

      <div className="app-layout">
        <aside className="app-sidebar">
          <ProgressHeader technologies={technologies} />
          <QuickActions 
            onMarkAllCompleted={markAllCompleted}
            onResetAll={resetAll}
            technologies={technologies}
            pickRandomTechnology={pickRandomTechnology}
          />
        </aside>

        <main className="app-main">
          <div className="technologies-grid">
            {filteredTechnologies.map(tech => (
              <TechnologyCard
                key={tech.id}
                technology={tech}
                onStatusChange={updateStatus}
                onNotesChange={updateNotes}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;