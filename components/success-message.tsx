"use client";

import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({ title, message, buttonText, onContinue }: SuccessMessageProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06152f]/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="success-title">
      <div className="w-full max-w-lg rounded-2xl bg-white px-7 py-10 text-center text-[#272727] shadow-2xl sm:px-10">
        <div className="mb-5 flex justify-center"><div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50"><CheckCircle className="h-12 w-12 text-green-600" /></div></div>
        <h2 id="success-title" className="mb-3 text-2xl font-bold text-[#00418d] sm:text-3xl">{title}</h2>
        <p className="mx-auto mb-8 max-w-md leading-7 text-gray-600">{message}</p>
        <button type="button" onClick={onContinue} className="rounded-full bg-[#f73e5d] px-8 py-3 font-semibold text-white shadow transition hover:bg-[#df2e4d]">{buttonText}</button>
      </div>
    </div>
  );
}
