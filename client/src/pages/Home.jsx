import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyTokens } from '../myTokens.js';
import { formatDate } from '../dates.js';

export default function Home() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const mine = getMyTokens();

  function submit(e) {
    e.preventDefault();
    // Accept a pasted link or just the code
    const match = code.trim().match(/[a-f0-9]{32}/i);
    if (match) navigate(`/track/${match[0].toLowerCase()}`);
  }

  return (
    <>
      <h1>Skip the line, not the service</h1>
      <p>Book a token online, follow your place in the queue live, and arrive when your turn is near.</p>
      <p className="row">
        <Link className="btn" to="/book">Book a token</Link>
        <Link className="btn btn-secondary" to="/board">See the live board</Link>
      </p>

      {mine.length > 0 && (
        <section className="card" aria-labelledby="mine">
          <h2 id="mine">Your tokens on this device</h2>
          <ul>
            {mine.map((t) => (
              <li key={t.accessCode}>
                <Link to={`/track/${t.accessCode}`}>{t.tokenNumber}</Link> - {t.service}, {formatDate(t.date)}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card" aria-labelledby="find">
        <h2 id="find">Have a tracking link or code?</h2>
        <form onSubmit={submit} className="row">
          <div className="field" style={{ margin: 0, flex: 1, minWidth: 220 }}>
            <label htmlFor="code">Tracking code or link</label>
            <input id="code" value={code} onChange={(e) => setCode(e.target.value)} />
          </div>
          <button className="btn" type="submit" style={{ alignSelf: 'flex-end' }}>Track</button>
        </form>
      </section>
    </>
  );
}
