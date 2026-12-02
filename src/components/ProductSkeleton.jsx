import React from "react";

export const ProductSkeleton = () => {
  return (
    <div className="animate-pulse rounded-3xl bg-white border border-gray-100 p-4 h-[430px] flex flex-col justify-between shadow-sm">
      <div>
        <div className="h-60 bg-gray-200 rounded-2xl mb-4 w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="h-6 bg-gray-200 rounded w-1/3"></div>
        <div className="h-9 w-9 bg-gray-200 rounded-xl"></div>
      </div>
    </div>
  );
};
