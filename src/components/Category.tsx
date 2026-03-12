import {
  FiBriefcase,
  FiBarChart2,
  FiDollarSign,
  FiMonitor,
  FiUser,
  FiFileText,
  FiTrendingUp,
  FiCamera,
  FiCoffee,
  FiPenTool,
  FiHeart,
  FiMusic,
} from "react-icons/fi";

const categories = [
  { icon: <FiBriefcase />, title: "Label", courses: "63,476 Courses", color: "bg-orange-100 text-[#FF6636]"},
  { icon: <FiBarChart2 />, title: "Business", courses: "52,822 Courses" , color: "bg-green-100 text-green-600"},
  { icon: <FiDollarSign />, title: "Finance & Accounting", courses: "33,841 Courses" , color: "bg-yellow-100 text-yellow-600"},
  { icon: <FiMonitor />, title: "IT & Software", courses: "22,649 Courses", color: "bg-blue-100 text-blue-600" },
  { icon: <FiUser />, title: "Personal Development", courses: "20,126 Courses", color: "bg-pink-100 text-pink-600" },
  { icon: <FiFileText />, title: "Office Productivity", courses: "13,932 Courses", color: "bg-indigo-100 text-indigo-600" },
  { icon: <FiTrendingUp />, title: "Marketing", courses: "12,068 Courses", color: "bg-green-100 text-green-600" },
  { icon: <FiCamera />, title: "Photography & Video", courses: "6,196 Courses", color: "bg-yellow-100 text-yellow-600" },
  { icon: <FiCoffee />, title: "Lifestyle", courses: "2,736 Courses" , color: "bg-pink-100 text-pink-600"},
  { icon: <FiPenTool />, title: "Design", courses: "2,960 Courses", color: "bg-indigo-100 text-indigo-600" },
  { icon: <FiHeart />, title: "Health & Fitness", courses: "1,678 Courses" , color: "bg-blue-100 text-blue-600"},
  { icon: <FiMusic />, title: "Music", courses: "959 Courses" , color: "bg-yellow-100 text-yellow-600"},
];

function Categories() {
  return (

    <section className="bg-white py-20">
        <div className="container mx-auto">
            <h2 className="mb-12 text-center text-3xl font-bold text-[#102026] lg:text-4xl">Browse top category </h2>
            <div className="grid gap-6  sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((item, index) =>(
                    <div  key={index} className="flex items-center gap-4 border border-gray-200 bg-white p-5 transition hover:shadow-lg">
                        <div className={`flex h-14 w-14 items-center justify-center text-xl ${item.color}`}>{item.icon}</div>
                        <div >
                            <h3 className="font-semibold text-[#1D2026]">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.courses}</p>
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-10 text-center text-sm text-gray-500">
                We have more category & subcategory {" "}
                <span className="m1-2 font-semibold text-[#FF6636]"> Browse All</span>
            </p>
        </div>
    </section>
    
    
  );
}

export default Categories;