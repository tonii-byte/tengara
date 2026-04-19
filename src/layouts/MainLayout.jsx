import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';
import { useEffect } from 'react';

export const MainLayout = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // Chatbot Injection from n8n 
  useEffect(() => {
    if (!document.getElementById('n8n-chat-script')) {
      const link = document.createElement('link');
      link.id = 'n8n-chat-style';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.id = 'n8n-chat-script';
      script.type = 'module';
      script.innerHTML = `
        import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
        
        // Timeout to ensure DOM is ready and conflicts are avoided
        setTimeout(() => {
          createChat({
            webhookUrl: 'https://n8n.drogon.online/webhook/d1c018dd-bac8-4856-86a2-6c2615c0de47/chat',
            webhookConfig: {
              method: 'POST'
            },
            showWelcomeScreen: false,
            defaultLanguage: 'es',
            botName: 'Tengara AI',
            botAvatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Tengara&backgroundColor=050714',
            initialMessages: [
              '¡Bienvenido! Soy tu asistente Tengara. ¿En qué puedo ayudarte?'
            ],
            i18n: {
              es: {
                title: 'Asistente Tengara',
                subtitle: 'El equipo de Tengara a tu disposición 24/7!! 🛡️💻',
                getStarted: 'Iniciar conversación',
                inputPlaceholder: 'Escribe tu mensaje aquí...',
                closeButtonTooltip: 'Cerrar chat',
              }
            }
          });
        }, 500);
      `;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <header className="topbar">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <h1 style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent)', textShadow: '0 0 10px var(--accent)'}}>TENGARA</span> 
            <span style={{ color: 'white', marginLeft: '10px' }}>PANEL DE CONTROL</span>
          </h1>
          
          <nav>
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Inicio</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
            <NavLink to="/status" className={({ isActive }) => isActive ? "active" : ""}>Estado</NavLink>
            <NavLink to="/poc" className={({ isActive }) => isActive ? "active" : ""}>Live Monitor</NavLink>
          </nav>

          {user && (
            <div className="user-info glass-panel" style={{ padding: '5px 15px', borderRadius: '20px' }}>
              <div className="user-tag">
                <span className="user-name">{user.user_metadata?.first_name?.toUpperCase() || user.email.split('@')[0].toUpperCase()}</span>
                <span className="user-role" style={{ color: 'var(--accent)'}}>OPERADOR</span>
              </div>
              <button onClick={handleLogout} className="btn-logout" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <LogOut size={14} /> SALIR
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <small>TENGARA - React UI over n8n & Supabase</small>
        </div>
      </footer>

      {/* Global CSS for n8n to override defaults matching previous implementation */}
      <style>{`
        :root {
          --chat--color--primary: #4f8cff !important;
          --chat--color--primary-shade-50: rgba(79, 140, 255, 0.5) !important;
          --chat--background-color: #050714 !important;
          --chat--header--background: #0b1020 !important;
          --chat--header--color: #4f8cff !important;
          --chat--user--message--background: rgba(79, 140, 255, 0.2) !important;
          --chat--user--message--color: #fff !important;
          --chat--bot--message--background: #111b27 !important;
          --chat--bot--message--color: var(--accent) !important;
          --chat--input--background: #ffffff !important;
          --chat--input--color: #000000 !important;
        }
      `}</style>
    </>
  );
};
