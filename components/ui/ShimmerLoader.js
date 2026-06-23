import React from 'react';

export default function ShimmerLoader({ type = 'table' }) {
  if (type === 'cards') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 bg-bg-secondary border border-border-custom rounded-xl space-y-3">
            <div className="h-4 w-1/3 bg-border-color rounded shimmer-bg" />
            <div className="h-8 w-2/3 bg-border-color rounded shimmer-bg" />
            <div className="h-3 w-1/2 bg-border-color rounded shimmer-bg" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="w-full h-[320px] bg-bg-secondary border border-border-custom rounded-xl p-6 flex flex-col justify-between shimmer-bg animate-pulse">
        <div className="h-4 w-1/4 bg-border-color rounded" />
        <div className="flex-1 flex items-end justify-between gap-2 px-4 py-8">
          {[40, 70, 45, 90, 50, 80, 60, 95].map((h, i) => (
            <div key={i} style={{ height: `${h}%` }} className="w-full bg-border-color rounded-t opacity-40" />
          ))}
        </div>
        <div className="h-3 w-full bg-border-color rounded" />
      </div>
    );
  }

  return (
    <div className="w-full bg-bg-secondary border border-border-custom rounded-xl p-6 space-y-6 animate-pulse">
      <div className="flex justify-between items-center pb-4 border-b border-border-custom">
        <div className="h-5 w-1/4 bg-border-color rounded shimmer-bg" />
        <div className="h-5 w-1/6 bg-border-color rounded shimmer-bg" />
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex justify-between items-center gap-4">
            <div className="h-4 flex-1 bg-border-color rounded shimmer-bg" />
            <div className="h-4 flex-1 bg-border-color rounded shimmer-bg" />
            <div className="h-4 flex-1 bg-border-color rounded shimmer-bg" />
            <div className="h-4 flex-1 bg-border-color rounded shimmer-bg" />
          </div>
        ))}
      </div>
    </div>
  );
}
