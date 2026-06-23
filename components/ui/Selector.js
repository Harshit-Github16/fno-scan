'use client';

import React from 'react';

export default function Selector({ label, value, options, onChange }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
      {label && (
        <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-1.5 rounded-lg border border-border-custom bg-bg-secondary text-text-primary text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
