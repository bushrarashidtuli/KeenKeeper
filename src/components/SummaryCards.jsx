
import {
  HiOutlineUsers,
  HiOutlineExclamationCircle,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const SummaryCards = ({ friends }) => {
  const summaries = [
    {
      title: "Total Friends",
      value: friends.length,
      icon: HiOutlineUsers,
      color: "text-green-700",
      bg: "bg-green-100",
    },
    {
      title: "Overdue",
      value: friends.filter((friend) => friend.status === "overdue").length,
      icon: HiOutlineExclamationCircle,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      title: "Almost Due",
      value: friends.filter((friend) => friend.status === "almost due").length,
      icon: HiOutlineClock,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      title: "On Track",
      value: friends.filter((friend) => friend.status === "on-track").length,
      icon: HiOutlineCheckCircle,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {summaries.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{item.title}</p>

              <div className={`${item.bg} ${item.color} p-2 rounded-xl`}>
                <Icon size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-4">
              {item.value}
            </h2>
          </div>
        );
      })}
    </section>
  );
};

export default SummaryCards;
