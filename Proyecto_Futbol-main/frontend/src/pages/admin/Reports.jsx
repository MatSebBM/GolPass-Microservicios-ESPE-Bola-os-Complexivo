import React, { useState, useEffect, useMemo } from 'react';
import { getMatches, getEscenarios } from '../../api/eventos';
import { abrirReporteGeneral, getReservasPorEvento } from '../../api/reservas';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ProgressBar } from 'primereact/progressbar';
import { ProgressSpinner } from 'primereact/progressspinner';

export default function Reports() {
  const [selectedMatch, setSelectedMatch] = useState('all');
  const [filterDate, setFilterDate] = useState(null);
  const [matches, setMatches] = useState([]);
  const [escenarios, setEscenarios] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [generandoPdf, setGenerandoPdf] = useState(false);

  useEffect(() => {
    Promise.all([
      getMatches(),
      getEscenarios(),
      getReservasPorEvento('all')
    ])
      .then(([mData, eData, rData]) => {
        setMatches(mData);
        setEscenarios(eData);
        setReservas(rData);
      })
      .catch((err) => setError(err.message || 'No se pudieron cargar los datos del reporte'))
      .finally(() => setLoading(false));
  }, []);

  const reportData = useMemo(() => matches.map(m => {
    const matchReservas = reservas.filter(r => r.eventoId === m.id && r.estado?.toLowerCase() === 'confirmada');
    const sold = matchReservas.reduce((sum, r) => sum + (r.detalleAsientos?.length || 0), 0);
    const revenue = matchReservas.reduce((sum, r) => sum + Number(r.montoTotal), 0);
    
    const stadium = escenarios.find(e => e.id === m.escenarioId);
    const capacity = stadium?.capacidad ? Number(stadium.capacidad) : 1;
    const occupancy = Math.min((sold / capacity) * 100, 100);

    return {
      ...m,
      sold,
      revenue,
      occupancy
    };
  }), [matches, escenarios, reservas]);

  const filteredData = useMemo(() => {
    let data = reportData;
    if (selectedMatch !== 'all') {
      data = data.filter(d => d.id === selectedMatch);
    }
    if (filterDate) {
      const filterDateString = filterDate.toDateString();
      data = data.filter(d => new Date(d.date).toDateString() === filterDateString);
    }
    return data;
  }, [reportData, selectedMatch, filterDate]);

  const globalTotals = useMemo(() => {
    const totalRevenue = filteredData.reduce((sum, d) => sum + d.revenue, 0);
    const totalSold = filteredData.reduce((sum, d) => sum + d.sold, 0);
    const avgOccupancy = filteredData.length > 0 
      ? filteredData.reduce((sum, d) => sum + d.occupancy, 0) / filteredData.length 
      : 0;
    
    return { totalRevenue, totalSold, avgOccupancy };
  }, [filteredData]);

  const handleExportarPdf = async () => {
    setGenerandoPdf(true);
    try {
      const fecha = filterDate
        ? `${filterDate.getFullYear()}-${String(filterDate.getMonth() + 1).padStart(2, '0')}-${String(filterDate.getDate()).padStart(2, '0')}`
        : undefined;
      await abrirReporteGeneral({
        eventoId: selectedMatch,
        fechaInicio: fecha,
        fechaFin: fecha,
      });
    } catch (err) {
      setError(err.message || 'No se pudo generar el reporte en PDF');
    } finally {
      setGenerandoPdf(false);
    }
  };

  const matchOptions = [
    { label: 'Todos los partidos', value: 'all' },
    ...matches.map(m => ({ label: m.title, value: m.id }))
  ];

  const dateTemplate = (rowData) => {
    return new Date(rowData.date).toLocaleDateString('es-EC');
  };

  const revenueTemplate = (rowData) => {
    return <span className="font-bold text-green-500">${rowData.revenue.toFixed(2)}</span>;
  };

  const occupancyTemplate = (rowData) => {
    return (
      <span className="text-sm font-bold text-color">{rowData.occupancy.toFixed(1)}%</span>
    );
  };

  const footer = (
    <div className="flex justify-content-between align-items-center py-2">
      <span className="font-bold text-color">Totales Consolidados:</span>
      <div className="flex gap-5">
        <span className="font-bold text-green-500">${globalTotals.totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
        <span className="font-bold text-primary">{globalTotals.avgOccupancy.toFixed(1)}% Promedio</span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-column gap-5">
      <div className="flex flex-column md:flex-row justify-content-between align-items-start md:align-items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-color m-0">Reporte Consolidado</h1>
          <p className="text-color-secondary mt-1">Análisis de ventas e ingresos por evento.</p>
        </div>
        <Button
          label="Exportar PDF"
          icon="pi pi-file-pdf"
          className="p-button-danger shadow-3"
          loading={generandoPdf}
          onClick={handleExportarPdf}
        />
      </div>

      <div className="solid-bg-white border-round-3xl shadow-4 p-5 border-1 border-200 mt-2">
        <div className="flex flex-column md:flex-row gap-4 mb-5 p-4 surface-50 border-round-2xl border-1 surface-border">
          <div className="flex flex-column gap-2 flex-1">
            <label className="text-xs font-bold text-color-secondary uppercase tracking-widest">Filtrar por Partido</label>
            <Dropdown value={selectedMatch} options={matchOptions} onChange={(e) => setSelectedMatch(e.value)} className="w-full border-round-lg" />
          </div>
          <div className="flex flex-column gap-2 flex-1">
            <label className="text-xs font-bold text-color-secondary uppercase tracking-widest">Fecha de Inicio</label>
            <Calendar value={filterDate} onChange={(e) => setFilterDate(e.value)} showIcon className="w-full border-round-lg" placeholder="Seleccionar Fecha" />
          </div>
          <div className="flex align-items-end">
            <Button icon="pi pi-filter-slash" label="Limpiar Filtros" className="p-button-secondary p-button-outlined border-round-lg shadow-1" onClick={() => { setSelectedMatch('all'); setFilterDate(null); }} />
          </div>
        </div>

        <div className="border-1 surface-border border-round-2xl overflow-hidden">
          {loading ? (
            <div className="flex justify-content-center p-6">
              <ProgressSpinner style={{ width: '3rem', height: '3rem' }} />
            </div>
          ) : error ? (
            <div className="p-5 text-center text-red-500">{error}</div>
          ) : (
            <DataTable value={filteredData} paginator rows={10} footer={footer} className="p-datatable-lg border-none" rowHover stripedRows={false}>
              <Column field="title" header="Partido" sortable className="font-bold text-color pl-4" style={{ minWidth: '250px' }}></Column>
              <Column field="date" header="Fecha" body={dateTemplate} sortable></Column>
              <Column field="sold" header="Boletos Vendidos" sortable></Column>
              <Column field="revenue" header="Ingresos Totales" body={revenueTemplate} sortable></Column>
              <Column field="occupancy" header="Ocupación" body={occupancyTemplate} sortable style={{ width: '25%' }} className="pr-4"></Column>
            </DataTable>
          )}
        </div>
      </div>
    </div>
  );
}
