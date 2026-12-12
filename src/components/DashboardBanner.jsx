
import { HiOutlineUserPlus, HiOutlineHeart } from "react-icons/hi2";

const DashboardBanner = ({ onAddFriend }) => {
  return (
    <section className="rounded-3xl px-6 py-12 md:py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          {}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Friends to keep close in your life
        </h1>

        <p className="text-gray-500 mt-4 leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the
          relationships that matter most.
        </p>

        <button
          onClick={onAddFriend}
          className="btn bg-green-700 hover:bg-green-800 text-white border-none mt-7 px-6"
        >
          <HiOutlineUserPlus size={20} />
          Add a Friend
        </button>
      </div>
    </section>
  );
};

export default DashboardBanner;
