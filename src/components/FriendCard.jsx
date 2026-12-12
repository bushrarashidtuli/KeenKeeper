import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi2";

const FriendCard = ({ friend }) => {
  const statusStyles = {
    overdue: "bg-red-100 text-red-700",
    "almost due": "bg-orange-100 text-orange-700",
    "on-track": "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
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
            {friend.days_since_contact} days since contact
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {friend.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-5">
        <span
          className={`text-xs font-medium px-3 py-1.5 rounded-full capitalize ${
            statusStyles[friend.status]
          }`}
        >
          {friend.status}
        </span>

        <Link
          to={`/friends/${friend.id}`}
          className="text-green-700 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
        >
          View Details
          <HiOutlineArrowRight />
        </Link>
      </div>
    </div>
  );
};

export default FriendCard;