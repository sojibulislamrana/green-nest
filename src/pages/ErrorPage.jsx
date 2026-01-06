import React from "react";
import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const err = useRouteError();
  const status = err?.status || 404;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#E7F4EC] px-4">
      <div className="max-w-lg mx-auto bg-white border border-[#CDE7D7] rounded-2xl p-8 text-center shadow-sm">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0E542C]/10 text-[#0E542C] text-3xl mb-4">
          🌿
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-[#0E542C]/60 mb-2">
          {status === 404 ? "Page not found" : "Something went wrong"}
        </p>
        <h1 className="text-4xl font-bold text-[#0E542C] mb-3">{status}</h1>
        <p className="text-sm text-[#0E542C]/70 mb-5">
          Oops! We couldn’t find that page in Green Nest. Maybe the link is
          wrong or the plant moved to a new pot 🪴
        </p>
        <Link
          to="/"
          className="btn bg-[#0E542C] hover:bg-[#0c4625] text-white border-none rounded-full px-6"
        >
          Back to Home
        </Link>
        <p className="text-[10px] text-[#0E542C]/40 mt-4">
          {err?.statusText || err?.message
            ? `Details: ${err.statusText || err.message}`
            : "Try checking the URL or go home."}
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
