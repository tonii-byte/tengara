import { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useReactTable, getCoreRowModel, getSortedRowModel, getPaginationRowModel, flexRender } from '@tanstack/react-table';
import * as XLSX from 'xlsx';
import { Download, TerminalSquare } from 'lucide-react';

export default function LiveMonitor() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const logEndRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      setData([
        { last_seen: "2026-04-15 12:00:00", attacker_ip: "192.168.1.105", count: 142, protocol: 'SSH', action: 'Intento acceso', country: 'CN' },
        { last_seen: "2026-04-15 11:45:00", attacker_ip: "45.12.33.11", count: 89, protocol: 'Telnet', action: 'Scan', country: 'RU' },
        { last_seen: "2026-04-15 11:30:00", attacker_ip: "103.22.11.9", count: 67, protocol: 'HTTP', action: 'SQLi attempt', country: 'BR' },
        { last_seen: "2026-04-15 11:15:00", attacker_ip: "185.33.21.4", count: 45, protocol: 'Redis', action: 'Auth bypass', country: 'US' },
        { last_seen: "2026-04-15 11:00:00", attacker_ip: "91.22.1.55", count: 32, protocol: 'FTP', action: 'Bruteforce', country: 'DE' },
        { last_seen: "2026-04-15 10:45:00", attacker_ip: "172.16.0.4", count: 21, protocol: 'SSH', action: 'Key upload attempt', country: 'UNKNOWN' },
      ]);
      setLoading(false);
    }, 800);

    // MOCK LIVE LOGS GENERATOR
    const interval = setInterval(() => {
        setLogs(prev => {
           const newL = [...prev, `[${new Date().toISOString()}] WARN: Honeypot trap fired for IP ${Math.floor(Math.random()*255)}.x.x.x`];
           return newL.slice(-100); // keep last 100
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Intrusiones");
    XLSX.writeFile(wb, "tengara_soc_report.xlsx");
  };

  const columns = useMemo(() => [
    { header: 'Última Vez', accessorKey: 'last_seen' },
    { header: 'IP Atacante', accessorKey: 'attacker_ip' },
    { header: 'País Orig', accessorKey: 'country' },
    { header: 'Protocolo', accessorKey: 'protocol' },
    { header: 'Acción Detectada', accessorKey: 'action' },
    { header: 'Impactos', accessorKey: 'count' },
  ], []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <p className="glitch" data-text="LIVE MONITOR (N8N FED)" style={{ margin: 0 }}>LIVE MONITOR (N8N FED)</p>
        <button className="btn-primary" onClick={exportToExcel} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Download size={16} /> Exportar Excel
        </button>
      </div>
      
      <section className="card glass-panel">
        <h3 style={{ marginBottom: '1rem', color: 'var(--accent)'}}>Eventos Analíticos Avanzados (DataGrid)</h3>
        {loading ? (
          <p>Cargando datos SOC...</p>
        ) : (
          <div className="table-wrapper">
            <table className="cyber-table" style={{ width: '100%' }}>
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th 
                        key={header.id} 
                        onClick={header.column.getToggleSortingHandler()}
                        style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {{ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map(row => (
                  <motion.tr key={row.id} className="table-row-hover">
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="btn-secondary">Anterior</button>
              <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="btn-primary">Siguiente</button>
            </div>
          </div>
        )}
      </section>

      {/* REPORTE DE LOGS RAW "CONSOLA MATRIX" */}
      <section className="card glass-panel" style={{ marginTop: '2rem', padding: 0, overflow: 'hidden' }}>
        <div style={{ background: '#03050a', padding: '10px 15px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <TerminalSquare size={18} color="var(--success)" />
          <span style={{ color: 'var(--success)', fontFamily: 'monospace', fontSize: '0.85rem' }}>// LIVE RAW FIREWALL LOGS STDOUT</span>
        </div>
        <div style={{ background: '#020306', height: '200px', overflowY: 'auto', padding: '15px', fontFamily: '"Courier New", monospace', fontSize: '0.8rem', color: '#00ff41' }}>
           {logs.map((L, idx) => (
             <div key={idx} style={{ marginBottom: '4px' }}>{L}</div>
           ))}
           <div ref={logEndRef} />
        </div>
      </section>
    </motion.div>
  );
}
