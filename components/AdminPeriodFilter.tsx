'use client';

import { CalendarDays, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Period = '7' | '30' | 'month' | 'custom';

function dateValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function AdminPeriodFilter() {
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>('7');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutside);
    return () => document.removeEventListener('mousedown', closeOnOutside);
  }, []);

  function choose(value: Period) {
    setPeriod(value);
    if (value === 'custom') return;
    const end = new Date();
    const start = new Date();
    if (value === '7') start.setDate(end.getDate() - 6);
    if (value === '30') start.setDate(end.getDate() - 29);
    if (value === 'month') start.setDate(1);
    setStartDate(dateValue(start));
    setEndDate(dateValue(end));
  }

  function publish(close = false) {
    window.dispatchEvent(new CustomEvent('admin-period-filter', { detail: { period, start: startDate, end: endDate } }));
    if (close) setOpen(false);
  }

  function reset() {
    setPeriod('7');
    setStartDate('');
    setEndDate('');
    window.dispatchEvent(new CustomEvent('admin-period-filter', { detail: { period: '7', start: '', end: '' } }));
  }

  return <div className="admin-period-filter" ref={wrapperRef}>
    <button className="admin-period-trigger" onClick={() => setOpen(value => !value)} aria-expanded={open}>
      <CalendarDays size={15} /> <span>Filter Periode</span> <ChevronDown size={14} />
    </button>
    {open && <div className="admin-period-popover">
      <div className="admin-period-popover-head"><b>Filter Periode</b><small>Pilih rentang laporan</small></div>
      <div className="admin-period-presets">
        {([['7', '7 Hari'], ['30', '30 Hari'], ['month', 'Bulan Ini'], ['custom', 'Custom']] as [Period, string][]).map(([value, label]) => <button key={value} className={period === value ? 'selected' : ''} onClick={() => choose(value)}>{label}</button>)}
      </div>
      <div className="admin-period-dates"><label>Dari<input type="date" value={startDate} onChange={event => { setPeriod('custom'); setStartDate(event.target.value); }} /></label><label>Sampai<input type="date" value={endDate} onChange={event => { setPeriod('custom'); setEndDate(event.target.value); }} /></label></div>
      <div className="admin-period-actions"><button className="admin-period-reset" onClick={reset}>Reset</button><button className="btn primary" onClick={() => publish(true)}>Terapkan</button></div>
    </div>}
  </div>;
}
