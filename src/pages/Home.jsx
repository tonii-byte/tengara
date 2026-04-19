import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div 
      className="hero"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="glitch" data-text="BIENVENIDO A TENGARA">BIENVENIDO A TENGARA</h2>
      <p>Sistema de monitorización y defensa activa contra ciberamenazas (Powered by React & n8n).</p>
      
      <div className="card-grid">
        <Link to="/dashboard" className="card glass-panel" style={{ textDecoration: 'none' }}>
          <h3 style={{ color: 'var(--accent)' }}>DASHBOARD</h3>
          <p>Visualización de ataques y estadísticas en tiempo real usando n8n Orchestration.</p>
        </Link>
        <Link to="/poc" className="card glass-panel" style={{ textDecoration: 'none' }}>
          <h3 style={{ color: 'var(--accent)' }}>LIVE MONITOR</h3>
          <p>Seguimiento al detalle con Datagrid Interactivo para analizar payloads.</p>
        </Link>
      </div>
    </motion.div>
  );
}
