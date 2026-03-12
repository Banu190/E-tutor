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
  { icon: <FiBriefcase />, title: "Label", courses: "63,476 Courses" },
  { icon: <FiBarChart2 />, title: "Business", courses: "52,822 Courses" },
  { icon: <FiDollarSign />, title: "Finance & Accounting", courses: "33,841 Courses" },
  { icon: <FiMonitor />, title: "IT & Software", courses: "22,649 Courses" },
  { icon: <FiUser />, title: "Personal Development", courses: "20,126 Courses" },
  { icon: <FiFileText />, title: "Office Productivity", courses: "13,932 Courses" },
  { icon: <FiTrendingUp />, title: "Marketing", courses: "12,068 Courses" },
  { icon: <FiCamera />, title: "Photography & Video", courses: "6,196 Courses" },
  { icon: <FiCoffee />, title: "Lifestyle", courses: "2,736 Courses" },
  { icon: <FiPenTool />, title: "Design", courses: "2,960 Courses" },
  { icon: <FiHeart />, title: "Health & Fitness", courses: "1,678 Courses" },
  { icon: <FiMusic />, title: "Music", courses: "959 Courses" },
];

function Categories() {
  return (

    <section className="categories">
        <div className="container">
            <h2 className="section-title">Browse top category </h2>
            <div className="categories-grid">
                {categories.map((item, index) =>(
                    <div className="category-card" key={index}>
                        <div className="category-icon">{item.icon}</div>
                        <div className="category-info">
                            <h3>{item.title}</h3>
                            <p>{item.courses}</p>
                        </div>
                    </div>
                ))}
            </div>
            <p className="categories-bottom-text">
                We have more category & subcategory {" "}
                <span> Browse All</span>
            </p>
        </div>
    </section>
    
    
  );
}

export default Categories;