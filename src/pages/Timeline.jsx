
import { useState } from "react";

import {
  HiOutlinePhone,
  HiOutlineChatBubbleLeft,
  HiOutlineVideoCamera,
  HiOutlineClock,
} from "react-icons/hi2";

const Timeline = () => {
  const [activities] = useState(() => {
    return JSON.parse(localStorage.getItem("activities")) || [];
  });

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredActivities =
    activeFilter === "All"
      ? activities
      : activities.filter(
          (activity) => activity.type === activeFilter
        );

  const activityIcons = {
    Call: HiOutlinePhone,
    Text: HiOutlineChatBubbleLeft,
    Video: HiOutlineVideoCamera,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Your Timeline
          </h1>

          <p className="text-gray-500 mt-2">
            Keep track of every moment you spend connecting with friends.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["All", "Call", "Text", "Video"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-green-700 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-green-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Timeline Activities */}
        {filteredActivities.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
            <HiOutlineClock className="text-4xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-gray-800">
              No activities yet
            </h2>

            <p className="text-gray-500 mt-2">
              Your friendship activities will appear here when you check in with a friend.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredActivities
              .slice()
              .sort(
                (a, b) => new Date(b.date) - new Date(a.date)
              )
              .map((activity) => {
                const Icon = activityIcons[activity.type];

                return (
                  <div
                    key={activity.id}
                    className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex items-center gap-4"
                  >
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                      {Icon && <Icon size={24} />}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {activity.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(activity.date).toLocaleString()}
                      </p>
                    </div>

                    <span className="ml-auto text-xs font-medium bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
                      {activity.type}
                    </span>
                  </div>
                );
              })}
          </div>
        )}

      </div>
    </div>
  );
};

export default Timeline;
