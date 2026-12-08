import React from 'react';

export interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ id, label, error, hint, required, children, className = '' }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
      </label>
      {children}
      {error ?
      <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p> :

      hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>
      }
    </div>);

}