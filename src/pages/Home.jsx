
import { useState } from "react";
import { toast } from "react-toastify";

import DashboardBanner from "../components/DashboardBanner";
import SummaryCards from "../components/SummaryCards";
import FriendCard from "../components/FriendCard";
import AddFriendModal from "../components/AddFriendModal";

import friendsData from "../data/friends.json";

const Home = () => {
  const [friends, setFriends] = useState(() => {
    const savedFriends = localStorage.getItem("friends");

    return savedFriends
      ? JSON.parse(savedFriends)
      : friendsData;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Exclude archived friends
  const activeFriends = friends.filter(
    (friend) => !friend.archived
  );

  // Add a new friend
  const handleAddFriend = (newFriend) => {
    const updatedFriends = [...friends, newFriend];

    setFriends(updatedFriends);

    localStorage.setItem(
      "friends",
      JSON.stringify(updatedFriends)
    );

    setIsAddModalOpen(false);

    toast.success(`${newFriend.name} added successfully!`);
  };

  // Apply search and status filters
  const filteredFriends = activeFriends.filter((friend) => {
    const matchesSearch = friend.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      activeFilter === "all" || friend.status === activeFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Dashboard Banner */}
        <DashboardBanner
          onAddFriend={() => setIsAddModalOpen(true)}
        />

        {/* Summary Cards */}
        <SummaryCards friends={activeFriends} />

        {/* Friends Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Your Friends
              </h2>

              <p className="text-gray-500 mt-1">
                Keep your important connections close.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {activeFriends.length} friends
            </span>
          </div>

          {/* Search */}
          <div className="mb-5">
            <input
              type="text"
              placeholder="Search friends by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input input-bordered w-full max-w-md rounded-xl bg-white text-gray-900 placeholder:text-gray-400 border-gray-300 focus:border-green-600 focus:outline-none"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { label: "All Friends", value: "all" },
              { label: "Overdue", value: "overdue" },
              { label: "Almost Due", value: "almost due" },
              { label: "On Track", value: "on-track" },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  activeFilter === filter.value
                    ? "bg-green-700 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-green-50"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Friend Cards */}
          {filteredFriends.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
              <h3 className="text-lg font-semibold text-gray-800">
                No friends found
              </h3>

              <p className="text-gray-500 mt-2">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredFriends.map((friend) => (
                <FriendCard
                  key={friend.id}
                  friend={friend}
                />
              ))}
            </div>
          )}
        </section>

      </div>

      {/* Add Friend Modal */}
      {isAddModalOpen && (
        <AddFriendModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddFriend}
        />
      )}
    </div>
  );
};

export default Home;
