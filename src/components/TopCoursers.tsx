import { FiStar } from "react-icons/fi";
import image1 from "../assets/TopCourses/image1.png"
import image2 from "../assets/TopCourses/image2.png"
import image3 from "../assets/TopCourses/image3.png"
import image4 from "../assets/TopCourses/image4.png"

const Courses = [
    {
        image:image1,
        category:"Design",
        title: "Machine Learning A-Z™: Hands-On Python & R In Data...",
        price: "$57"

    },
    {
        image:image2,
        category:"Development",
        title: "The Complete 2021 Web Development Bootcamp",
        price: "$57"

    },
    {
        image:image3,
        category:"Business",
        title: "Learn Python Programming Masterclass",
        price: "$57"

    },
    {
        image:image4,
        category:"Marketing",
        title: "The Complete Digital Marketing Course - 12 Courses in 1",
        price: "$57"

    },

];
function TopCourses() {
    return (
        <section className="bg-gray-50 py-20">
            <div className="container mx-auto">
                <h2 className="mb-12 text-center text-3xl font-bold text-[#1D2026] lg:text-4xl">
                    Best selling courses
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Courses.map((course, index) =>(
                        <div key ={index} className="overflow-hidden border border-gray-200 bg-white transition hover:shadow-lg">
                            <img src={course.image} alt ="course" />
                            <div className="p-5">

                                <div className="mb-3 flex items-center justify-between">

                                    <span className="text-xs font-semibold uppercase text-blue-600">
                                    {course.category}
                                    </span>

                                    <span className="font-bold text-[#FF6636]">
                                    {course.price}
                                    </span>

                                </div>

                                <h3 className="mb-4 font-semibold text-[#1D2026] leading-snug">
                                    {course.title}
                                </h3>

                                <div className="flex items-center justify-between text-sm text-gray-500">

                                    <div className="flex items-center gap-1 text-yellow-500">
                                    <FiStar />
                                    <span>5.0</span>
                                    </div>

                                    <span>265.7K students</span>

                                </div>

                                </div>
                            </div>
                       
                    ))}
                </div>
            </div>
        </section>
    )
}
export default TopCourses