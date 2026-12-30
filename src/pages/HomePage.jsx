import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function HomePage({ designs = [] }) {
  const [selectedDesign, setSelectedDesign] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-medium text-slate-900 mb-3">Designs</h1>
          <hr className="border-t border-slate-600" />
        </div>

        {designs.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            No designs added yet.
          </div>
        ) : (
          <div className="max-h-[65vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {designs.map((design) => (
                <button
                  key={design.id}
                  type="button"
                  onClick={() => setSelectedDesign(design)}
                  className="relative aspect-square bg-[#f7fae9] border border-[#e6edd4] flex items-center justify-center overflow-hidden cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition"
                >
                  <img
                    src={design.src}
                    alt={`Design #${design.number}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-xs font-semibold">
                    #{design.number}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Popup Modal */}
      {selectedDesign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedDesign(null)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900">
                Image #{selectedDesign.number}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedDesign(null)}
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full rounded-xl overflow-hidden bg-[#f7fae9] border border-[#e6edd4] flex items-center justify-center">
              <img
                src={selectedDesign.src}
                alt={`Design #${selectedDesign.number}`}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}