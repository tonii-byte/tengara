import { motion } from 'framer-motion';

export default function Status() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container">
      <p className="glitch" data-text="ESTADO DEL PROYECTO">ESTADO DEL PROYECTO</p>
      
      <section className="card glass-panel" style={{ marginTop: '1.5rem' }}>
        <h3>Fases de Despliegue</h3>
        <p className="note" style={{ marginBottom: '1rem' }}>
          Seguimiento visual del estado actual de la infraestructura y orquestación de ataques.
        </p>

        <ul className="status-steps" style={{ listStyle: 'none', paddingLeft: 0 }}>
          <motion.li whileHover={{ x: 10 }} style={{ padding: '10px', borderLeft: '3px solid var(--success)', marginBottom: '10px', background: 'rgba(60, 207, 145, 0.1)' }}>
            <strong>[✓] Fase 1:</strong> Interfaz gráfica React y componentes base. (Completado)
          </motion.li>
          <motion.li whileHover={{ x: 10 }} style={{ padding: '10px', borderLeft: '3px solid var(--success)', marginBottom: '10px', background: 'rgba(60, 207, 145, 0.1)' }}>
            <strong>[✓] Fase 2:</strong> Integración de UI Premium Estilo ElasticSearch. (Completado)
          </motion.li>
          <motion.li whileHover={{ x: 10 }} style={{ padding: '10px', borderLeft: '3px solid var(--success)', marginBottom: '10px', background: 'rgba(60, 207, 145, 0.1)' }}>
            <strong>[✓] Fase 3:</strong> Sistema Auth en Supabase y prevencion de conflictos de Email. (Completado)
          </motion.li>
          <motion.li whileHover={{ x: 10 }} style={{ padding: '10px', borderLeft: '3px solid var(--warning)', marginBottom: '10px', background: 'rgba(255, 183, 77, 0.1)' }}>
            <strong>[⚡] Fase 4:</strong> N8N Workflow de Ingestión - El Honeypot manda logs a n8n. (En progreso en Backend)
          </motion.li>
          <motion.li whileHover={{ x: 10 }} style={{ padding: '10px', borderLeft: '3px solid var(--danger)', marginBottom: '10px', background: 'rgba(255, 92, 122, 0.1)' }}>
            <strong>[X] Fase 5:</strong> Conectar Endpoints Reales a React desde n8n. (Pendiente configuración URL Webhook)
          </motion.li>
        </ul>
      </section>

      <div className="diagram" style={{ marginTop: '2rem' }}>
        <h3 style={{ color: 'var(--text)'}}>Arquitectura Lógica Atual:</h3>
        <div className="diagram-box">
          <motion.div className="diagram-item" whileHover={{ scale: 1.1 }}>Honeypot + VPS</motion.div>
          <span className="diagram-arrow">➔</span>
          <motion.div className="diagram-item" style={{ borderColor: 'var(--accent)', color: 'var(--accent)'}} whileHover={{ scale: 1.1 }}>Workflows n8n</motion.div>
          <span className="diagram-arrow">➔</span>
          <motion.div className="diagram-item" whileHover={{ scale: 1.1 }}>BB.DD. MySQL</motion.div>
          <span className="diagram-arrow">➔</span>
          <motion.div className="diagram-item" style={{ borderColor: 'var(--accent)', color: 'var(--accent)'}} whileHover={{ scale: 1.1 }}>Workflows n8n API</motion.div>
          <span className="diagram-arrow">➔</span>
          <motion.div className="diagram-item" whileHover={{ scale: 1.1, background: 'var(--accent)', color: 'white' }}>TENGARA React UI</motion.div>
        </div>
      </div>
    </motion.div>
  );
}
