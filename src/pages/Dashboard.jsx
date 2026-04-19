import { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { Filter } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [startDate, setStartDate] = useState(new Date(new Date().setDate(new Date().getDate() - 7)));
  const [endDate, setEndDate] = useState(new Date());
  const [regionFilter, setRegionFilter] = useState('ALL');

  // KPI States
  const [kpis, setKpis] = useState({
    total_attacks: 0,
    unique_ips: 0,
    blocked_today: 0,
    active_threats: 0,
    defcon: 0
  });

  const [dashboardData, setDashboardData] = useState(null);

  const fetchFilteredData = () => {
    setLoading(true);
    // MOCK Fetch mimicking filter applications
    setTimeout(() => {
      const multiplier = regionFilter === 'ALL' ? 1 : 0.4;
      
      setKpis({
        total_attacks: Math.floor(18452 * multiplier),
        unique_ips: Math.floor(1102 * multiplier),
        active_threats: Math.floor(27 * multiplier),
        blocked_today: Math.floor(512 * multiplier),
        defcon: multiplier === 1 ? 0.85 : 0.4
      });

      setDashboardData({
        radar: {
          indicator: [
            { name: 'Brute Force', max: 100 },
            { name: 'XSS', max: 100 },
            { name: 'SQLi', max: 100 },
            { name: 'DDoS', max: 100 },
            { name: 'RCE', max: 100 },
            { name: 'Exploit', max: 100 }
          ],
          value: [
             Math.floor(95 * multiplier), 
             Math.floor(40 * multiplier), 
             Math.floor(80 * multiplier), 
             Math.floor(25 * multiplier), 
             Math.floor(10 * multiplier), 
             Math.floor(60 * multiplier)
          ]
        },
        country: {
           labels: ['China', 'Rusia', 'EEUU', 'Brasil', 'Alemania', 'Irán'],
           data: [750, 420, 310, 250, 190, 120].map(v => Math.floor(v * multiplier))
        },
        service: {
            labels: ['SSH (22)', 'Telnet (23)', 'HTTP (80)', 'SMB (445)', 'FTP (21)', 'Redis (6379)'],
            data: [1500, 950, 800, 400, 250, 110].map(v => Math.floor(v * multiplier))
        },
        trend: {
            labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
            data: [40, 65, 220, 500, 450, 380].map(v => Math.floor(v * multiplier * (Math.random() + 0.5)))
        },
        funnel: [
            { value: Math.floor(1000 * multiplier), name: '1. Scans' },
            { value: Math.floor(800 * multiplier), name: '2. Intentos Auth' },
            { value: Math.floor(400 * multiplier), name: '3. Explotación Dir' },
            { value: Math.floor(100 * multiplier), name: '4. Bloqueo Inmediato' },
            { value: Math.floor(10 * multiplier), name: '5. Mitigados (Banned)' }
        ]
      });
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    fetchFilteredData();
  }, [startDate, endDate, regionFilter]);


  /* --- OPTIONS GRÁFICOS CONFIG --- */
  
  const getDefconOptions = () => ({
    series: [{
      type: 'gauge', startAngle: 180, endAngle: 0, min: 0, max: 1, splitNumber: 4,
      itemStyle: { color: '#ff0055', shadowColor: 'rgba(255, 0, 85, 0.5)', shadowBlur: 10 },
      progress: { show: true, width: 18 },
      pointer: { show: false },
      axisLine: { lineStyle: { width: 18, color: [[1, 'rgba(255,255,255,0.1)']] } },
      axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
      title: { show: true, offsetCenter: [0, '20%'], color: 'var(--text-muted)' },
      detail: {
        valueAnimation: true,
        formatter: (value) => value > 0.7 ? 'CRÍTICO' : (value > 0.4 ? 'ELEVADO' : 'NORMAL'),
        color: kpis.defcon > 0.7 ? 'var(--danger)' : (kpis.defcon > 0.4 ? 'var(--warning)' : 'var(--success)'),
        fontSize: 20
      },
      data: [{ value: kpis.defcon, name: 'TENGARA DEFCON' }]
    }]
  });

  const getTrendOptions = () => ({
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(5, 7, 20, 0.9)', borderColor: 'var(--accent)', textStyle: { color: '#fff' }},
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: dashboardData?.trend.labels, axisLabel: { color: '#829ab1'} },
    yAxis: { type: 'value', axisLabel: { color: '#829ab1'}, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } } },
    series: [{
      name: 'Ataques', type: 'line', smooth: true, data: dashboardData?.trend.data,
      areaStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: 'rgba(0, 229, 255, 0.5)' }, { offset: 1, color: 'rgba(0, 229, 255, 0)' }]
        }
      },
      itemStyle: { color: 'var(--accent)' }
    }]
  });

  const getCountryOptions = () => ({
    tooltip: { trigger: 'item', backgroundColor: 'rgba(5, 7, 20, 0.9)', borderColor: '#ff0055', textStyle: { color: '#fff' } },
    legend: { bottom: '0%', left: 'center', textStyle: { color: '#829ab1' } },
    series: [{
      name: 'Países', type: 'pie', radius: ['40%', '70%'], center: ['50%', '45%'],
      itemStyle: { borderRadius: 5, borderColor: '#0b1020', borderWidth: 2 },
      label: { show: false, position: 'center' },
      emphasis: { label: { show: true, fontSize: 20, fontWeight: 'bold', color: '#fff' } },
      data: dashboardData?.country.labels.map((label, idx) => ({ value: dashboardData.country.data[idx], name: label }))
    }]
  });

  const getServiceOptions = () => ({
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(5, 7, 20, 0.9)', borderColor: '#00ff88', textStyle: { color: '#fff' }},
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: dashboardData?.service.labels, axisLabel: { color: '#829ab1', interval: 0, rotate: 30 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }, axisLabel: { color: '#829ab1'} },
    series: [{
      name: 'Accesos', type: 'bar', barWidth: '60%', data: dashboardData?.service.data,
      itemStyle: { color: '#00ff88', borderRadius: [4, 4, 0, 0] }
    }]
  });

  const getRadarOptions = () => ({
    tooltip: { backgroundColor: 'rgba(5,7,20,0.9)', textStyle: { color: '#fff'} },
    radar: {
      indicator: dashboardData?.radar.indicator,
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.1)' } },
      splitArea: { show: false },
      axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.2)' } },
      axisName: { color: '#829ab1' }
    },
    series: [{
      name: 'Vectores', type: 'radar', areaStyle: { color: 'rgba(255, 170, 0, 0.4)' },
      itemStyle: { color: '#ffaa00' }, lineStyle: { width: 2 },
      data: [ { value: dashboardData?.radar.value, name: 'Volumen Relativo' } ]
    }]
  });

  const getFunnelOptions = () => ({
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b} : {c}', backgroundColor: 'rgba(5, 7, 20, 0.9)', textStyle: { color: '#fff' } },
    series: [{
      name: 'Fases Ataque', type: 'funnel', left: '10%', top: 20, bottom: 20, width: '80%',
      min: 0, max: 1000, minSize: '10%', maxSize: '100%', sort: 'descending', gap: 2,
      label: { show: true, position: 'inside', color: '#fff', textBorderColor: '#000', textBorderWidth: 2 },
      itemStyle: { borderColor: '#fff', borderWidth: 0, shadowBlur: 10, shadowOffsetX: 0, shadowOffsetY: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' },
      data: dashboardData?.funnel
    }]
  });

  /* ---------------------- */

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      
      {/* GLOBAL FILTERS WIDGET */}
      <section className="glass-panel" style={{ padding: '15px', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent)' }}>
          <Filter size={20} /> <strong style={{ letterSpacing: '2px' }}>MOTOR DE FILTROS</strong>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>DESDE:</span>
          <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} className="btn-secondary" style={{ padding: '5px' }} />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>HASTA:</span>
          <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} className="btn-secondary" style={{ padding: '5px' }} />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>REGIÓN:</span>
          <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="btn-secondary" style={{ padding: '8px', border: 'none', borderRadius: '4px' }}>
             <option value="ALL">Todo el Mundo</option>
             <option value="ASIA">Asia / Pacífico</option>
             <option value="EUROPE">Europa</option>
             <option value="AMERICAS">Américas</option>
          </select>
        </div>
      </section>

      {/* KPIS */}
      <section className="kpi-grid">
        <motion.div className="kpi-card glass-panel" whileHover={{ scale: 1.05 }}>
          <h3>IMPULSO TOTAL</h3>
          <div className="value">{loading ? '...' : kpis.total_attacks}</div>
        </motion.div>
        <motion.div className="kpi-card glass-panel" whileHover={{ scale: 1.05 }}>
          <h3>HOSTS IDENTIFICADOS</h3>
          <div className="value">{loading ? '...' : kpis.unique_ips}</div>
        </motion.div>
        <motion.div className="kpi-card alert glass-panel" whileHover={{ scale: 1.05 }}>
          <h3>VECTORES ACTIVOS</h3>
          <div className="value">{loading ? '...' : kpis.active_threats}</div>
        </motion.div>
        <motion.div className="kpi-card glass-panel" style={{ padding: '0px' }} whileHover={{ scale: 1.05 }}>
           {loading ? null : <ReactECharts option={getDefconOptions()} style={{ height: '140px', width: '100%', marginTop: '-10px' }} />}
        </motion.div>
      </section>

      {loading ? (
        <div style={{ textAlign: 'center', margin: '4rem 0', color: 'var(--accent)' }}>Recalculando Matrices Analíticas...</div>
      ) : (
        <>
          <section className="grid-2">
            <article className="card glass-panel">
              <h3 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>TENDENCIAS EN RED (TIMELINE)</h3>
              <div className="interactive-chart-container" style={{ height: '280px' }}>
                <ReactECharts option={getTrendOptions()} style={{ height: '100%', width: '100%' }} />
              </div>
            </article>

            <article className="card glass-panel">
              <h3 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>PAÍSES ORIGEN (DOUGHNUT)</h3>
              <div className="interactive-chart-container" style={{ height: '280px' }}>
                <ReactECharts option={getCountryOptions()} style={{ height: '100%', width: '100%' }} />
              </div>
            </article>
          </section>

          <section className="grid-2" style={{ marginTop: '20px' }}>
            <article className="card glass-panel">
              <h3 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>SERVICIOS BAJO ATAQUE (BARS)</h3>
              <div className="interactive-chart-container" style={{ height: '280px' }}>
                <ReactECharts option={getServiceOptions()} style={{ height: '100%', width: '100%' }} />
              </div>
            </article>
            
            <article className="card glass-panel">
              <h3 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>EMBUDO DE MITIGACIÓN (FUNNEL)</h3>
              <div className="interactive-chart-container" style={{ height: '280px' }}>
                <ReactECharts option={getFunnelOptions()} style={{ height: '100%', width: '100%' }} />
              </div>
            </article>
          </section>

          <section className="card glass-panel" style={{ marginTop: '20px', marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>VECTORES DE AMENAZA (RADAR 360)</h3>
            <div className="interactive-chart-container" style={{ height: '350px' }}>
              <ReactECharts option={getRadarOptions()} style={{ height: '100%', width: '100%' }} />
            </div>
          </section>
        </>
      )}

    </motion.div>
  );
}
