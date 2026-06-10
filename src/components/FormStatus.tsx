"use client";

export function FormSuccess({ message }: { message: string }) {
  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
      <p className="text-sm text-green-700 font-body">{message}</p>
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
      <p className="text-sm text-red-700 font-body">{message}</p>
    </div>
  );
}
