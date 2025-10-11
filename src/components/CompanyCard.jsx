import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Globe, MapPin, Users } from "lucide-react";

export default function CompanyCard({ company }) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo or Initials */}
          {company.logo ? (
            <img
              src={company.logo}
              alt={company.name}
              className="w-12 h-12 rounded-full object-cover border"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
              {company.name.charAt(0)}
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {company.name}
            </h3>
            <div className="text-sm text-gray-500 flex items-center gap-1">
              <MapPin size={14} /> {company.location}
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-400 font-medium">
          Founded: {company.founded}
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-gray-600 mt-3 line-clamp-3">
        {company.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users size={14} /> {company.size}
          </div>
          <div className="flex items-center gap-1">
            <Globe size={14} /> {company.industry}
          </div>
        </div>

        <a
          href={company.website}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:underline"
        >
          Visit <ExternalLink size={14} />
        </a>
      </div>
    </motion.article>
  );
}
