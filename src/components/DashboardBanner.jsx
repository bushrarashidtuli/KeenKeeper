
import { HiOutlineUserPlus, HiOutlineHeart } from "react-icons/hi2";

const DashboardBanner = ({ onAddFriend }) => {
  return (
    <section className="bg-green-50 rounded-3xl px-6 py-12 md:py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-3 rounded-full">
            <HiOutlineHeart className="text-green-700 text-3xl" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Keep Your Friendships Alive
        </h1>

        <p className="text-gray-500 mt-4 leading-relaxed">
          Life gets busy, but friendships matter. Keep track of your
          connections and never let meaningful relationships fade away.
        </p>

        <button
          onClick={onAddFriend}
          className="btn bg-green-700 hover:bg-green-800 text-white border-none mt-7 rounded-xl px-6"
        >
          <HiOutlineUserPlus size={20} />
          Add a Friend
        </button>
      </div>
    </section>
  );
};

export default DashboardBanner;
