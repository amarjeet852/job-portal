import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import useGetAllJob from "@/hooks/useGetAllJob";

// Demo jobs shown when no real jobs from API
const demoJobs = [
  {
    _id: "demo1",
    title: "Frontend Developer",
    description: "Build modern, responsive UI using React.js and Tailwind CSS. Work with REST APIs and collaborate with backend team.",
    location: "Bangalore, India",
    positions: 3,
    jobType: "Full Time",
    salary: "8-12",
    company: { name: "TechCorp Solutions" },
  },
  {
    _id: "demo2",
    title: "Backend Developer (Java)",
    description: "Design and build scalable REST APIs using Spring Boot. Work with PostgreSQL and microservices architecture.",
    location: "Hyderabad, India",
    positions: 2,
    jobType: "Full Time",
    salary: "10-18",
    company: { name: "Infosys Digital" },
  },
  {
    _id: "demo3",
    title: "Full Stack Developer",
    description: "End-to-end development using React.js frontend and Node.js backend. Experience with MongoDB preferred.",
    location: "Remote",
    positions: 5,
    jobType: "Full Time",
    salary: "12-20",
    company: { name: "Startup Hub India" },
  },
  {
    _id: "demo4",
    title: "Data Science Engineer",
    description: "Work on ML models, data pipelines, and AI solutions. Python and deep learning knowledge required.",
    location: "Pune, India",
    positions: 2,
    jobType: "Full Time",
    salary: "15-25",
    company: { name: "AI Ventures" },
  },
  {
    _id: "demo5",
    title: "DevOps Engineer",
    description: "Manage CI/CD pipelines, Docker containers, and cloud infrastructure on AWS. Linux expertise needed.",
    location: "Mumbai, India",
    positions: 1,
    jobType: "Full Time",
    salary: "14-22",
    company: { name: "CloudBase Tech" },
  },
  {
    _id: "demo6",
    title: "SDE-1 (Software Engineer)",
    description: "Build and maintain scalable software systems. Strong DSA and problem-solving skills required. Fresh graduates welcome.",
    location: "Noida, India",
    positions: 4,
    jobType: "Full Time",
    salary: "6-10",
    company: { name: "Product Startup" },
  },
];

const LatestJob = () => {
  useGetAllJob();
  const allJobs = useSelector((store) => store.job?.allJobs) || [];
  const jobsToShow = allJobs.length > 0 ? allJobs.slice(0, 6) : demoJobs;
  const isDemo = allJobs.length === 0;

  return (
    <div className="max-w-6xl mx-auto my-20 px-4">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-4xl font-bold">
          <span className="text-purple-600">Latest</span> Job & Top Openings
        </h1>
        {isDemo && (
          <span className="text-xs bg-yellow-100 text-yellow-700 border border-yellow-300 px-3 py-1 rounded-full font-medium">
            Sample Jobs
          </span>
        )}
      </div>
      <p className="text-gray-500 mb-8 text-sm">
        {isDemo
          ? "Showing sample listings — sign up as a recruiter to post real jobs!"
          : `${allJobs.length} jobs available — apply now!`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {jobsToShow.map((job) => (
          <LatestJobCards key={job._id} job={job} isDemo={isDemo} />
        ))}
      </div>
    </div>
  );
};

export default LatestJob;
