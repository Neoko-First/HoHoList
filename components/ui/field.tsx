import React from 'react';

interface FieldProps {
  label?: string;
  helper?: string;
  htmlFor?: string;
  children: React.ReactNode;
}

export function Field({ label, helper, htmlFor, children }: FieldProps) {
  return (
    <div className="field">
      {label && (
        <label className="label" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      {children}
      {helper && <span className="helper">{helper}</span>}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="input" {...props} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="textarea" {...props} />;
}
