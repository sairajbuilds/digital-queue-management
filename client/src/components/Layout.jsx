import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Public display screens get no navigation
  if (pathname.startsWith('/board/')) return <main id="main" className="board-page">{children}</main>;

  const home = user ? (user.role === 'admin' ? '/admin' : '/staff') : null;

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <div className="container header-row">
          <Link to="/" className="brand">Digital Queue</Link>
          <nav aria-label="Main">
            <NavLink to="/book">Book a token</NavLink>
            <NavLink to="/board">Live board</NavLink>
            {home ? (
              <>
                <NavLink to={home}>{user.role === 'admin' ? 'Admin' : 'My counter'}</NavLink>
                <button className="link-button" onClick={() => { logout(); navigate('/'); }}>
                  Log out ({user.name})
                </button>
              </>
            ) : (
              <NavLink to="/login">Staff login</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main id="main" className="container" tabIndex={-1}>{children}</main>
    </>
  );
}
