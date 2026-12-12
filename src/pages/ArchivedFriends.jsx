
import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineArchiveBox, HiOutlineArrowLeft } from "react-icons/hi2";

import friendsData from "../data/friends.json";

const ArchivedFriends = () => {
  const [archivedFriends, setArchivedFriends] = useState(() => {
    const savedFriends = JSON.parse(localStorage.getItem("friends"));

    const friends = savedFriends || friendsData;

    return friends.filter((friend) => friend.archived);
  });

  const handleRestore = (friendId) => {
    const savedFriends =
      JSON.parse(localStorage.getItem("friends")) || friendsData;

    const updatedFriends = savedFriends.map((friend) =>
      friend.id === friendId
        ? { ...friend, archived: false }
        : friend
    );

    localStorage.setItem("friends", JSON.stringify(updatedFriends));

    setArchivedFriends(
      updatedFriends.filter((friend) => friend.archived)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-green-700 font-medium mb-6"
        >
          <HiOutlineArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Archived Friends
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your archived friendships and restore connections.
          </p>
        </div>

        {archivedFriends.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
            <HiOutlineArchiveBox className="text-5xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-gray-800">
              No archived friends
            </h2>

            <p className="text-gray-500 mt-2">
              Friends you archive will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {archivedFriends.map((friend) => (
              <div
                key={friend.id}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={friend.picture}
                    alt={friend.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {friend.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {friend.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleRestore(friend.id)}
                  className="btn bg-green-700 hover:bg-green-800 text-white border-none rounded-xl w-full mt-5"
                >
                  Restore Friend
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchivedFriends;
