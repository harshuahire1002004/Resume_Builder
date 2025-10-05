import React from "react";
import moment from "moment";
import { Toaster } from 'react-hot-toast';


const ResumeSummaryCard = ({
  imgUrl,
  title,
  createdAt,
  updatedAt,
  onSelect,
  onDelete,
  completion,
  isPremium,
  isNew,
}) => {
  return (
    <div
      className="bg-white shadow-md rounded-xl p-4 cursor-pointer hover:shadow-lg transition relative"
      onClick={onSelect}
    >
      {/* Thumbnail */}
      {imgUrl ? (
        <img
          src={imgUrl}
          alt={title}
          className="w-full h-32 object-cover rounded-lg mb-3"
        />
      ) : (
        <div className="w-full h-32 bg-gray-200 rounded-lg mb-3 flex items-center justify-center text-gray-500">
          No Image
        </div>
      )}

      {/* Title */}
      <h3 className="text-lg font-semibold">{title || "Untitled Resume"}</h3>

      {/* Dates */}
      <p className="text-sm text-gray-500">
        Created: {moment(createdAt).format("MMM DD, YYYY")}
      </p>
      <p className="text-sm text-gray-500">
        Updated: {moment(updatedAt).fromNow()}
      </p>

      {/* Progress */}
      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-violet-600 h-2 rounded-full"
          style={{ width: `${completion}%` }}
        />
      </div>
      <p className="text-xs text-gray-600 mt-1">{completion}% Completed</p>

      {/* Badges */}
      <div className="flex gap-2 mt-2">
        {isPremium && (
          <span className="px-2 py-1 text-xs bg-yellow-300 text-yellow-800 rounded">
            Premium
          </span>
        )}
        {isNew && (
          <span className="px-2 py-1 text-xs bg-green-200 text-green-800 rounded">
            New
          </span>
        )}
      </div>

      {/* Delete Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};

export default ResumeSummaryCard;
