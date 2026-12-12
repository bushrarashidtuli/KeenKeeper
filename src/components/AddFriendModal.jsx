
import { useState } from "react";
import { toast } from "react-toastify";

const AddFriendModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    picture: "",
    bio: "",
    tags: "",
    goal: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.goal.trim()
    ) {
      toast.error("Please fill in the required fields.");
      return;
    }

    const today = new Date();
    const nextContactDate = new Date(today);
    nextContactDate.setDate(nextContactDate.getDate() + 7);

    const formattedDate = [
      nextContactDate.getFullYear(),
      String(nextContactDate.getMonth() + 1).padStart(2, "0"),
      String(nextContactDate.getDate()).padStart(2, "0"),
    ].join("-");

    const newFriend = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      picture:
        formData.picture.trim() ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name.trim())}&background=dcfce7&color=166534`,
      bio: formData.bio.trim() || "A wonderful friend.",
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      goal: formData.goal.trim(),
      days_since_contact: 0,
      status: "on-track",
      next_due_date: formattedDate,
      archived: false,
    };

    onAdd(newFriend);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Add a Friend
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Add someone important to your circle.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900 text-2xl"
            aria-label="Close form"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label font-medium text-gray-700">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter friend's name"
              className="input input-bordered w-full bg-white text-gray-900 border-gray-300"
              required
            />
          </div>

          <div>
            <label className="label font-medium text-gray-700">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="friend@example.com"
              className="input input-bordered w-full bg-white text-gray-900 border-gray-300"
              required
            />
          </div>

          <div>
            <label className="label font-medium text-gray-700">
              Profile Picture URL
            </label>
            <input
              type="url"
              name="picture"
              value={formData.picture}
              onChange={handleChange}
              placeholder="https://example.com/photo.jpg"
              className="input input-bordered w-full bg-white text-gray-900 border-gray-300"
            />
            <p className="text-xs text-gray-400 mt-1">
              Optional. A default avatar will be used if left empty.
            </p>
          </div>

          <div>
            <label className="label font-medium text-gray-700">
              About / Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write a little about your friend..."
              rows="3"
              className="textarea textarea-bordered w-full bg-white text-gray-900 border-gray-300"
            />
          </div>

          <div>
            <label className="label font-medium text-gray-700">
              Friendship Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="College, Travel, Close Friend"
              className="input input-bordered w-full bg-white text-gray-900 border-gray-300"
            />
            <p className="text-xs text-gray-400 mt-1">
              Separate multiple tags with commas.
            </p>
          </div>

          <div>
            <label className="label font-medium text-gray-700">
              Friendship Goal *
            </label>
            <textarea
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              placeholder="e.g. Call at least once every week"
              rows="2"
              className="textarea textarea-bordered w-full bg-white text-gray-900 border-gray-300"
              required
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn bg-green-700 hover:bg-green-800 text-white border-none rounded-xl"
            >
              Add Friend
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFriendModal;
