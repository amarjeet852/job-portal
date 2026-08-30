import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { useNavigate } from "react-router-dom";

const categories = [
  { label: "Frontend Developer", icon: "🎨" },
  { label: "Backend Developer", icon: "⚙️" },
  { label: "Full Stack Developer", icon: "🚀" },
  { label: "AI / ML", icon: "🤖" },
  { label: "Data Science", icon: "📊" },
  { label: "Data Analytics", icon: "📈" },
  { label: "DevOps Engineer", icon: "🔧" },
  { label: "SDE Jobs", icon: "💻" },
  { label: "Mobile Developer", icon: "📱" },
  { label: "Cloud Engineer", icon: "☁️" },
];

const CategoryCarousel = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Explore{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
            Job Categories
          </span>
        </h2>
        <p className="text-gray-500 text-sm">Find opportunities in your domain</p>
      </div>

      <Carousel className="w-full">
        <CarouselContent className="-ml-2 md:-ml-4">
          {categories.map((category, index) => (
            <CarouselItem
              key={index}
              className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              <div
                onClick={() => navigate(`/jobs?search=${category.label}`)}
                className="h-20 flex flex-col items-center justify-center rounded-2xl shadow-sm border border-gray-100 bg-white hover:border-purple-300 hover:shadow-md hover:bg-purple-50 transition-all cursor-pointer group gap-1 px-2"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </span>
                <span className="text-xs font-semibold text-gray-600 group-hover:text-purple-600 text-center leading-tight">
                  {category.label}
                </span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 bg-white shadow-md border border-gray-200" />
        <CarouselNext className="right-0 bg-white shadow-md border border-gray-200" />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
