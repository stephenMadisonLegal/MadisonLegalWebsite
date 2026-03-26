import React from 'react';
import { cn } from '@/lib/utils';
import { PlusIcon } from 'lucide-react';

export function ContactCard({
  title = 'Contact With Us',
  description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
  contactInfo,
  className,
  formSectionClassName,
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        'bg-white border relative grid h-full w-full shadow-2xl rounded-xl overflow-hidden md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      {...props}
    >
      <PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-slate-300" />
      <PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-slate-300" />
      <PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-slate-300" />
      <PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-slate-300" />
      <div className="flex flex-col justify-between lg:col-span-2">
        <div className="relative h-full space-y-4 px-6 py-10 md:p-12">
          <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl text-slate-900 tracking-tight">
            {title}
          </h1>
          <p className="text-slate-600 max-w-xl text-base md:text-lg lg:text-xl font-medium mt-4">
            {description}
          </p>
          <div className="grid gap-6 md:grid md:grid-cols-2 lg:grid-cols-2 mt-12">
            {contactInfo?.map((info, index) => (
              <ContactInfo key={index} {...info} />
            ))}
          </div>
        </div>
      </div>
      <div
        className={cn(
          'bg-slate-50 flex h-full w-full items-center border-t border-slate-200 p-8 md:col-span-1 md:border-t-0 md:border-l',
          formSectionClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function ContactInfo({
  icon: Icon,
  label,
  value,
  className,
  ...props
}) {
  return (
    <div className={cn('flex items-center gap-5 py-4', className)} {...props}>
      <div className="bg-blue-50 rounded-2xl p-4 text-blue-600 shadow-sm border border-blue-100 flex-shrink-0">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="font-bold text-slate-900 text-lg">{label}</p>
        <p className="text-slate-600 font-medium">{value}</p>
      </div>
    </div>
  );
}
