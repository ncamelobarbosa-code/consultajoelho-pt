// Períodos em que a agenda está FECHADA (férias/ausências).
// Editar aqui para ligar/desligar bloqueios. Datas ISO (YYYY-MM-DD), inclusivas.
export type BlockTipo = 'Presencial' | 'Vídeo' | 'all';

export const AGENDA_BLOCKS: { from: string; to: string; tipo: BlockTipo; motivo: string }[] = [
  // Natal e Ano Novo — sem consultas (presencial e vídeo)
  { from: '2026-12-23', to: '2026-12-25', tipo: 'all', motivo: 'ferias' },
  { from: '2026-12-29', to: '2026-12-31', tipo: 'all', motivo: 'ferias' },
  // Para fechar a agenda num período, adicionar uma entrada (datas ISO, inclusivas). Exemplo:
  // { from: '2026-08-15', to: '2026-08-29', tipo: 'all', motivo: 'ferias' },
];

// Devolve o bloqueio aplicável a (data, tipo), ou null se disponível.
export function agendaBlock(dateISO: string, tipo: 'Presencial' | 'Vídeo') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) return null;
  for (const b of AGENDA_BLOCKS) {
    if (dateISO >= b.from && dateISO <= b.to && (b.tipo === 'all' || b.tipo === tipo)) return b;
  }
  return null;
}
