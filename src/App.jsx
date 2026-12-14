import { useEffect, useState } from 'react';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [databaseStatus, setDatabaseStatus] = useState({
    loading: true,
    database: '',
    error: ''
  });

  useEffect(() => {
    let active = true;

    fetch(`${apiUrl}/api/health/db`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || 'Database check failed');
        }
        return result;
      })
      .then((result) => {
        if (active) {
          setDatabaseStatus({ loading: false, database: result.database, error: '' });
        }
      })
      .catch((error) => {
        if (active) {
          setDatabaseStatus({ loading: false, database: '', error: error.message });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="brand-mark" aria-hidden="true">T</div>
        <p className="eyebrow">TASKHUB WORKSPACE</p>
        <h1 id="welcome-title">Your workspace is ready.</h1>
        <p className="intro">
          A fresh start for your projects. Your React frontend is connected to an
          Express API and PostgreSQL.
        </p>
        <div className="status-card" role="status" aria-live="polite">
          <span className={`status-dot ${databaseStatus.error ? 'offline' : ''}`} />
          <div>
            <p className="status-label">DATABASE CONNECTION</p>
            <p className="status-value">
              {databaseStatus.loading
                ? 'Checking connection…'
                : databaseStatus.error
                  ? databaseStatus.error
                  : `Connected to ${databaseStatus.database}`}
            </p>
          </div>
        </div>
      </section>
      <footer>Built to help your team move work forward.</footer>
    </main>
  );
}

export default App;
