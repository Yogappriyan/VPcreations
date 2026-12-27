import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Service } from '../../types';
import { getServiceIcon } from '../../lib/serviceIcons';
import { getServiceImage } from '../../lib/assets';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const IconComponent = getServiceIcon(service.icon);
  const serviceImage = getServiceImage(service);
  const [imgFailed, setImgFailed] = useState(false);
  const subCount = service.subServices?.length || 0;
  const previewFeatures =
    service.subServices && service.subServices.length > 0
      ? service.subServices.slice(0, 3).map((s) => s.title.replace(/^\d+\.\s*/, ''))
      : (service.features || []).slice(0, 3);

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group rounded-2xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 transition-all duration-200 flex flex-col h-full overflow-hidden"
    >
      {/* Service Visual */}
      <div className="relative aspect-[16/9] w-full bg-[#060a16] overflow-hidden border-b border-slate-800/70 shrink-0">
        {!imgFailed ? (
          <img
            src={serviceImage}
            alt={`${service.title} visual showcase`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#080d1a] to-sky-950/40 flex items-center justify-center">
            <IconComponent className="w-10 h-10 text-sky-400/70" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a]/80 via-[#080d1a]/15 to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 group-hover:border-sky-500/40 transition-colors shrink-0">
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="text-right text-xs text-slate-500 tabular-nums">
              {index !== undefined && (
                <span className="font-mono text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}
              {service.category && (
                <span className="block text-[12px] text-slate-400 mt-0.5">
                  {service.category}
                </span>
              )}
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2.5 group-hover:text-sky-300 transition-colors font-['Outfit'] leading-snug">
            {service.title}
          </h3>

          <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-3">
            {service.subtitle || service.description}
          </p>

          {previewFeatures.length > 0 && (
            <ul className="space-y-1.5 text-xs text-slate-300 mb-6 border-t border-slate-800/70 pt-4">
              {previewFeatures.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sky-400 mt-0.5" aria-hidden="true">·</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-800/70 text-xs font-medium">
          <span className="text-slate-500 tabular-nums">
            {subCount > 0 ? `${subCount} solutions` : `${service.features?.length || 0} deliverables`}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sky-400 group-hover:text-sky-300 transition-colors whitespace-nowrap shrink-0">
            <span>Explore Service</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
};
