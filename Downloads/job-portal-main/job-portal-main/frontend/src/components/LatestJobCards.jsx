import React from "react";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, IndianRupee, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const companyInitials = (name) => {
  if (!name) return "?";
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
};

const bgColors = [
  "bg-purple-100 text-purple-700",
  "bg-blue-100 text-blue-700",
  "bg-green-100 text-green-700",
  "bg-orange-100 text-orange-700",
  "bg-pink-100 text-pink-700",
];

const LatestJobCards = ({ job, isDemo }) => {
  const navigate = useNavigate();
  if (!job) return null;

  const colorClass = bgColors[job._id?.charCodeAt(job._id.length - 1) % bgColors.length] || bgColors[0];

  return (
    <div className="group p-5 rounded-2xl shadow-md bg-white border border-gray-100 cursor-pointer hover:shadow-xl hover:border-purple-200 transition-all duration-200 flex flex-col gap-4">
      {/* Company Header */}
      <div className="flex items-center gap-3">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${colorClass}`}>
          {companyInitials(job?.company?.name)}
        </div>
        <div>
          <h2 className="font-semibold text-gray-800 text-sm leading-tight">
            {job?.company?.name || "Unknown Company"}
          </h2>
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
            <MapPin className="w-3 h-3" />
            {job?.location || "Location not specified"}
          </div>
        </div>
        {isDemo && (
          <span className="ml-auto text-xs text-yellow-600 bg-yellow-50 border border-yellow-200 px-2 py-0.5 rounded-full">
            Sample
          </span>
        )}
      </div>

      {/* Job Title & Description */}
      <div>
        <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-purple-600 transition-colors">
          {job?.title || "Job Title"}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
          {job?.description?.slice(0, 100) || "No description available"}...
        </p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <Badge className="text-blue-700 bg-blue-50 border border-blue-100 font-medium text-xs flex items-center gap-1" variant="outline">
          <Briefcase className="w-3 h-3" />
          {job?.positions || "N/A"} Positions
        </Badge>
        <Badge className="text-green-700 bg-green-50 border border-green-100 font-medium text-xs flex items-center gap-1" variant="outline">
          <Clock className="w-3 h-3" />
          {job?.jobType || "Full Time"}
        </Badge>
        <Badge className="text-purple-700 bg-purple-50 border border-purple-100 font-medium text-xs flex items-center gap-1" variant="outline">
          <IndianRupee className="w-3 h-3" />
          {job?.salary ? `${job.salary} LPA` : "Competitive"}
        </Badge>
      </div>

      {/* Apply Button */}
      <Button
        onClick={() => !isDemo && navigate(`/jobs/${job._id}`)}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-white rounded-xl font-semibold text-sm mt-auto"
      >
        {isDemo ? "Sign Up to Apply" : "View & Apply"}
      </Button>
    </div>
  );
};

export default LatestJobCards;
