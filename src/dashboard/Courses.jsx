import { collection, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { useAuth } from "../Context/Context";
import { Link } from "react-router-dom";

const Courses = (props) => {
  const [courses, setCourses] = useState([]);

  const { user } = useAuth();
    const {userData} = useAuth()

  const getUserCourses = async () => {
    if (!user) return;

    const q = query(collection(db, "courses"), where("userId", "==", user.uid));
    const snapshot = await getDocs(q);

    const courseData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setCourses(courseData);
    console.log(courses);
  };

  useEffect(() => {
    getUserCourses();
  }, [user]);

  return (
    <div>
      <h2 className="text-3xl font-bold">Courses</h2>
      <p className="text-gray-400">
        Unlock the world of web development effortlessly with our innovative
        e-learning courses. Elevate your skills, build a dynamic portfolio, and
        launch your web development or no-code career with our industry-aligned
        certifications and dedicated job placement assistance.
      </p>
      <div className="grid grid-cols-2 mt-6 gap-12">
        {courses.map((item, index) => (
          <Link to={`/course/${item.id}`}>
            <div
              key={item.id || index}
              className="border border-gray-200 rounded-2xl"
            >
              <div>
                <img
                  src={item.courseImagePath}
                  alt={item.title}
                  className="rounded-2xl"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="border-b border-gray-300 pb-6 ">
                  {item.description}
                </p>
              </div>
              <div className="flex justify-between px-5 pb-2">
                <div className="flex gap-2">
                  <span className="text-gray-500">By</span>
                  <h3 className="font-bold">{userData?.firstName}</h3>
                </div>
                <p className=" text-xl">${item.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Courses;
