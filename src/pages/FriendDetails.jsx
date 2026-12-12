
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  HiOutlinePhone,
  HiOutlineChatBubbleLeft,
  HiOutlineVideoCamera,
  HiOutlineArrowLeft,
} from "react-icons/hi2";

import friendsData from "../data/friends.json";

const FriendDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [savedFriends, setSavedFriends] = useState(() => {
    return JSON.parse(localStorage.getItem("friends")) || friendsData;
  });

  const friend = savedFriends.find(
    (item) => item.id === Number(id)
  );

  const [activities, setActivities] = useState(() => {
    return JSON.parse(localStorage.getItem("activities")) || [];
  });

  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(friend?.goal || "");

  // Save updated friendship goal
  const handleSaveGoal = () => {
    if (!goalInput.trim()) {
      toast.error("Friendship goal cannot be empty!");
      return;
    }

    const updatedFriends = savedFriends.map((item) =>
      item.id === friend.id
        ? { ...item, goal: goalInput.trim() }
        : item
    );

    setSavedFriends(updatedFriends);

    localStorage.setItem(
      "friends",
      JSON.stringify(updatedFriends)
    );

    setIsEditingGoal(false);

    toast.success("Friendship goal updated!");
  };

  // Cancel editing
  const handleCancelGoal = () => {
    setGoalInput(friend.goal);
    setIsEditingGoal(false);
  };

  // Handle Call, Text, and Video activities
  const handleCheckIn = (type) => {
    const newActivity = {
      id: Date.now(),
      friendId: friend.id,
      friendName: friend.name,
      type,
      title: `${type} with ${friend.name}`,
      date: new Date().toISOString(),
    };

    const updatedActivities = [...activities, newActivity];

    setActivities(updatedActivities);

    localStorage.setItem(
      "activities",
      JSON.stringify(updatedActivities)
    );

    toast.success(`${type} activity recorded!`);
  };

  // Handle Friend Deletion
  const handleDelete = () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${friend.name}?`
    );

    if (!confirmDelete) return;

    const updatedFriends = savedFriends.filter(
      (item) => item.id !== friend.id
    );

    localStorage.setItem(
      "friends",
      JSON.stringify(updatedFriends)
    );

    toast.success(`${friend.name} deleted successfully!`);

    navigate("/");
  };

  // Handle Friend Archiving
  const handleArchive = () => {
    const confirmArchive = window.confirm(
      `Are you sure you want to archive ${friend.name}?`
    );

    if (!confirmArchive) return;

    const updatedFriends = savedFriends.map((item) =>
      item.id === friend.id
        ? { ...item, archived: true }
        : item
    );

    localStorage.setItem(
      "friends",
      JSON.stringify(updatedFriends)
    );

    toast.success(`${friend.name} archived successfully!`);

    navigate("/");
  };

  // Handle Friend Snoozing
  const handleSnooze = () => {
    const confirmSnooze = window.confirm(
      `Snooze ${friend.name}'s reminder for 7 days?`
    );

    if (!confirmSnooze) return;

    const currentDueDate = new Date(
      `${friend.next_due_date}T00:00:00`
    );

    const newDueDate = new Date(currentDueDate.getTime());

    newDueDate.setDate(newDueDate.getDate() + 7);

    const formattedDate = [
      newDueDate.getFullYear(),
      String(newDueDate.getMonth() + 1).padStart(2, "0"),
      String(newDueDate.getDate()).padStart(2, "0"),
    ].join("-");

    const updatedFriends = savedFriends.map((item) =>
      item.id === friend.id
        ? {
            ...item,
            next_due_date: formattedDate,
            snoozed: true,
          }
        : item
    );

    localStorage.setItem(
      "friends",
      JSON.stringify(updatedFriends)
    );

    toast.success(`${friend.name}'s reminder snoozed for 7 days!`);

    navigate("/");
  };

  if (!friend || friend.archived) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Friend not found!
        </h1>

        <Link to="/" className="btn bg-green-700 text-white">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-green-700 font-medium mb-6 hover:text-green-900"
        >
          <HiOutlineArrowLeft size={20} />
          Back to Friends
        </Link>

        {/* Friend Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <img
              src={friend.picture}
              alt={friend.name}
              className="w-24 h-24 rounded-full object-cover"
            />

            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold text-gray-900">
                {friend.name}
              </h1>

              <p className="text-gray-500 mt-1">
                {friend.email}
              </p>

              <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${
                  friend.status === "overdue"
                    ? "bg-red-100 text-red-700"
                    : friend.status === "almost due"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {friend.status}
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-6">
            <h2 className="font-semibold text-gray-900 mb-2">
              About
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {friend.bio}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {friend.tags.map((tag) => (
              <span
                key={tag}
                className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Friend Actions */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={handleSnooze}
            className="btn btn-outline btn-warning rounded-xl"
          >
            Snooze
          </button>

          <button
            onClick={handleArchive}
            className="btn btn-outline btn-neutral rounded-xl"
          >
            Archive
          </button>

          <button
            onClick={handleDelete}
            className="btn btn-outline btn-error rounded-xl"
          >
            Delete
          </button>
        </div>

        {/* Friendship Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <p className="text-sm text-gray-500">
              Days Since Last Contact
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-3">
              {friend.days_since_contact} days
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <p className="text-sm text-gray-500">
              Next Contact Date
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-3">
              {friend.next_due_date}
            </h2>
          </div>
        </div>

        {/* Friendship Goal */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-gray-900">
              Friendship Goal
            </h2>

            {!isEditingGoal && (
              <button
                onClick={() => setIsEditingGoal(true)}
                className="btn btn-sm btn-outline btn-success rounded-lg"
              >
                Edit
              </button>
            )}
          </div>

          <p className="text-gray-500 text-sm mt-2">
            Your goal for staying connected:
          </p>

          {isEditingGoal ? (
            <div className="mt-4">
              <textarea
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                className="textarea textarea-bordered w-full bg-white text-gray-900 border-gray-300 focus:border-green-600 focus:outline-none"
                rows="3"
                placeholder="Write your friendship goal..."
              />

              <div className="flex gap-3 mt-3">
                <button
                  onClick={handleSaveGoal}
                  className="btn bg-green-700 hover:bg-green-800 text-white border-none rounded-xl"
                >
                  Save Goal
                </button>

                <button
                  onClick={handleCancelGoal}
                  className="btn btn-outline rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-green-700 font-semibold text-lg mt-3">
              {friend.goal}
            </p>
          )}
        </div>

        {/* Quick Check-In */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-6">
          <h2 className="text-lg font-bold text-gray-900">
            Quick Check-In
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Make time to connect with {friend.name}.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
            <button
              onClick={() => handleCheckIn("Call")}
              className="btn bg-green-700 hover:bg-green-800 text-white border-none rounded-xl"
            >
              <HiOutlinePhone size={20} />
              Call
            </button>

            <button
              onClick={() => handleCheckIn("Text")}
              className="btn bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl"
            >
              <HiOutlineChatBubbleLeft size={20} />
              Text
            </button>

            <button
              onClick={() => handleCheckIn("Video")}
              className="btn bg-purple-600 hover:bg-purple-700 text-white border-none rounded-xl"
            >
              <HiOutlineVideoCamera size={20} />
              Video
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FriendDetails;
