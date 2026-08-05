import React, { useState, useEffect } from 'react';
import { getEscenarios, getEscenarioDetalle } from '../../api/eventos';
import { Dropdown } from 'primereact/dropdown';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Message } from 'primereact/message';

const ESTADO_ASIENTO_LABEL = { disponible: 'Disponibles', reservado: 'Reservados', vendido: 'Vendidos' };

export default function StadiumManagement() {
  const [escenarios, setEscenarios] = useState([]);
  const [escenarioId, setEscenarioId] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEscenarios()
      .then((data) => {
        setEscenarios(data);
        if (data.length > 0) setEscenarioId(data[0].id);
      })
      .catch((err) => setError(err.message || 'No se pudieron cargar los estadios'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!escenarioId) return;
    getEscenarioDetalle(escenarioId)
      .then(setDetalle)
      .catch((err) => setError(err.message || 'No se pudo cargar el detalle del estadio'));
  }, [escenarioId]);

  const contarPorEstado = (asientos) =>
    asientos.reduce((acc, a) => {
      acc[a.estado] = (acc[a.estado] ?? 0) + 1;
      return acc;
    }, {});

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
          <h1 className="text-3xl font-bold text-color m-0">Consulta de Estadio</h1>
          <p className="text-color-secondary mt-1">Revisa la capacidad y disponibilidad por secciones.</p>
        </div>
        <Dropdown
          value={escenarioId}
          options={escenarios.map((e) => ({ label: e.nombre, value: e.id }))}
          onChange={(e) => setEscenarioId(e.value)}
          placeholder="Selecciona un estadio"
          className="w-20rem p-inputtext-lg border-round-xl"
        />
      </div>

      {error && <Message severity="error" text={error} />}

      {detalle && (
        <div className="solid-bg-white border-round-3xl p-5 shadow-4 border-1 border-200">
          <div className="flex flex-column md:flex-row gap-5 text-color-secondary mb-5 pb-4 border-bottom-1 surface-border">
            <span className="flex align-items-center gap-2 font-medium text-lg">
              <i className="pi pi-map-marker text-primary text-xl"></i>
              {detalle.ubicacion}
            </span>
            <span className="flex align-items-center gap-2 font-medium text-lg">
              <i className="pi pi-users text-primary text-xl"></i>
              Capacidad: <span className="font-bold text-color">{detalle.capacidad} espectadores</span>
            </span>
          </div>

          <div className="grid">
            {(detalle.seccion ?? []).map((seccion) => {
              const asientos = (seccion.fila ?? []).flatMap((f) => f.asiento ?? []);
              const conteo = contarPorEstado(asientos);
              return (
                <div key={seccion.id} className="col-12 md:col-6 lg:col-4">
                  <div className="surface-ground border-round-2xl p-4 border-1 surface-border h-full flex flex-column transition-all hover:shadow-2">
                    <div className="flex justify-content-between align-items-start mb-4">
                      <span className="font-bold text-xl text-color m-0">{seccion.nombre}</span>
                      <div className="flex flex-column align-items-end">
                        <span className="text-sm font-bold text-primary">{(seccion.fila ?? []).length} filas</span>
                        <span className="text-xs text-color-secondary">{asientos.length} asientos totales</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-column gap-2 mt-auto">
                      {Object.entries(ESTADO_ASIENTO_LABEL).map(([estado, label]) => {
                        const count = conteo[estado] ?? 0;
                        const bgColor = estado === 'disponible' ? 'surface-section border-1 border-green-500 text-green-400' : estado === 'reservado' ? 'surface-section border-1 border-yellow-500 text-yellow-400' : 'surface-section border-1 border-red-500 text-red-400';
                        return (
                          <div key={estado} className="flex justify-content-between align-items-center p-2 border-round-lg surface-card border-1 surface-border">
                            <span className="text-sm text-color-secondary">{label}</span>
                            <span className={`text-sm font-bold px-2 py-1 border-round ${bgColor}`}>
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {(detalle.seccion ?? []).length === 0 && (
            <div className="text-center p-6 text-color-secondary">
              <i className="pi pi-inbox text-4xl mb-3"></i>
              <p className="m-0 text-lg">Este estadio todavía no tiene secciones registradas.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
