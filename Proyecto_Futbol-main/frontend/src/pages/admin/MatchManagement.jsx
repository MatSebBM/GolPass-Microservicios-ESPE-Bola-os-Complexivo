import React, { useState, useEffect } from 'react';
import { getMatches, getEscenarios } from '../../api/eventos';
import { getReservasPorEvento, cancelarReserva } from '../../api/reservas';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Message } from 'primereact/message';

const ESTADO_RESERVA_LABEL = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada',
  expirada: 'Expirada',
};

function toLocalDateTimeString(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function MatchManagement() {
  const [matches, setMatches] = useState([]);
  const [escenarios, setEscenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [reservasMatch, setReservasMatch] = useState(null);
  const [reservas, setReservas] = useState([]);
  const [loadingReservas, setLoadingReservas] = useState(false);
  const [reservasError, setReservasError] = useState('');

  const loadData = () => {
    setLoading(true);
    Promise.all([getMatches(), getEscenarios()])
      .then(([matchesData, escenariosData]) => {
        setMatches(matchesData);
        setEscenarios(escenariosData);
      })
      .catch((err) => setError(err.message || 'No se pudo cargar la información'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const openReservas = async (match) => {
    setReservasMatch(match);
    setReservasError('');
    setLoadingReservas(true);
    try {
      const data = await getReservasPorEvento(match.id);
      setReservas(data);
    } catch (err) {
      setReservasError(err.message || 'No se pudieron cargar las reservas de este partido');
    } finally {
      setLoadingReservas(false);
    }
  };

  const handleCancelReserva = async (reservaId) => {
    try {
      await cancelarReserva(reservaId);
      // La API probablemente cambie el estado en backend, actualizamos localmente
      setReservas(reservas.map(r => r.id === reservaId ? { ...r, estado: 'cancelada' } : r));
    } catch (err) {
      setReservasError(err.message || 'No se pudo cancelar la reserva');
    }
  };

  const escenarioOptions = escenarios.map(e => ({ label: e.nombre, value: e.id }));

  if (loading) {
    return (
      <div className="flex justify-content-center p-8">
        <ProgressSpinner style={{ width: '3rem', height: '3rem' }} />
      </div>
    );
  }

  return (
    <div className="flex flex-column gap-5">
      <div className="flex flex-column md:flex-row justify-content-between align-items-start md:align-items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-color m-0">Programación de Partidos</h1>
          <p className="text-color-secondary mt-1">Consulta los eventos deportivos y sus reservas.</p>
        </div>
      </div>

      {error && <Message severity="error" text={error} />}

      <div className="flex flex-column gap-4">
        {matches.map(match => (
          <div key={match.id} className="solid-bg-white border-round-3xl shadow-4 overflow-hidden border-1 border-200 flex flex-column md:flex-row transition-all hover:shadow-6 group relative">
             <div className="w-full md:w-20rem h-12rem md:h-auto relative">
                <img src={match.imageUrl} alt={match.title} className="w-full h-full object-cover" />
                <div className="absolute top-0 left-0 w-full h-full bg-black-alpha-40 transition-alpha group-hover:bg-black-alpha-20"></div>
                <div className="absolute bottom-0 left-0 p-3">
                   <span className="font-bold text-white bg-primary px-3 py-1 border-round-xl shadow-2">
                     ${match.priceBase.toFixed(2)} Base
                   </span>
                </div>
             </div>

             <div className="flex-1 p-4 md:p-5 flex flex-column justify-content-between relative">
                <div className="absolute top-0 right-0 p-4 flex gap-2">
                   <Button icon="pi pi-list" className="p-button-rounded p-button-info p-button-text surface-100 hover:surface-200" onClick={() => openReservas(match)} tooltip="Ver Reservas" />
                </div>

                <div className="mb-4 pr-8">
                  <h3 className="font-bold text-3xl text-color m-0 mb-2">{match.title}</h3>
                  <div className="flex align-items-center gap-2 text-color-secondary">
                     <i className="pi pi-map-marker text-primary text-lg"></i>
                     <span className="font-medium text-lg">{match.stadium}</span>
                  </div>
                </div>

                <div className="flex flex-column md:flex-row align-items-start md:align-items-center gap-4 mt-auto border-top-1 surface-border pt-4">
                  <div className="flex align-items-center gap-3 surface-overlay px-4 py-3 border-round-2xl border-1 border-blue-800">
                     <i className="pi pi-calendar text-blue-500 text-2xl"></i>
                     <div className="flex flex-column">
                        <span className="text-xs text-blue-500 font-bold uppercase tracking-widest">Fecha Programada</span>
                        <span className="text-base font-bold text-color mt-1">{new Date(match.date).toLocaleString('es-EC', { dateStyle: 'long', timeStyle: 'short' })}</span>
                     </div>
                  </div>
                  <div className="flex align-items-center gap-3 surface-overlay px-4 py-3 border-round-2xl border-1 border-green-800">
                     <i className="pi pi-check-circle text-green-400 text-2xl"></i>
                     <div className="flex flex-column">
                        <span className="text-xs text-green-400 font-bold uppercase tracking-widest">Estado</span>
                        <span className="text-base font-bold text-green-300 mt-1">Venta Abierta</span>
                     </div>
                  </div>
                </div>
             </div>
          </div>
        ))}
      </div>



      <Dialog
        header={`Reservas - ${reservasMatch?.title ?? ''}`}
        visible={!!reservasMatch}
        onHide={() => setReservasMatch(null)}
        style={{ width: '700px' }}
        breakpoints={{ '960px': '90vw' }}
      >
        {reservasError && <Message severity="error" text={reservasError} className="w-full mb-3" />}
        {loadingReservas ? (
          <div className="flex justify-content-center p-5">
            <ProgressSpinner style={{ width: '2rem', height: '2rem' }} />
          </div>
        ) : (
          <DataTable value={reservas} paginator rows={8} emptyMessage="Este partido todavía no tiene reservas.">
            <Column field="usuarioId" header="Usuario" style={{ maxWidth: '180px' }} body={(r) => <span className="text-xs font-mono">{r.usuarioId}</span>} />
            <Column header="Asientos" body={(r) => r.detalleAsientos?.length ?? 0} />
            <Column field="montoTotal" header="Monto" body={(r) => `$${Number(r.montoTotal).toFixed(2)}`} />
            <Column field="estado" header="Estado" body={(r) => ESTADO_RESERVA_LABEL[r.estado?.toLowerCase()] ?? r.estado} />
            <Column field="fechaReserva" header="Fecha" body={(r) => new Date(r.fechaReserva).toLocaleString('es-EC')} />
            <Column body={(r) => (
              <Button
                icon="pi pi-times"
                className="p-button-rounded p-button-danger p-button-text"
                tooltip="Cancelar Reserva"
                disabled={r.estado?.toLowerCase() !== 'pendiente' && r.estado?.toLowerCase() !== 'confirmada'}
                onClick={() => handleCancelReserva(r.id)}
              />
            )} />
          </DataTable>
        )}
      </Dialog>


    </div>
  );
}
