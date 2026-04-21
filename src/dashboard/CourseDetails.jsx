import { doc, getDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { db } from '../lib/firebase'
import { toast } from 'react-toastify'
import { useAuth } from '../Context/Context'

const CourseDetails = () => {
  const {id} = useParams()
  const [course, setCourses] = useState(null)
  const navigate = useNavigate()

  const {userData} = useAuth()

  const getCourse = async () =>{
    try{
      const docRef = doc(db, 'courses',id)
      const snapshot = await getDoc(docRef)
      if(snapshot.exists()){
        setCourses({id:snapshot.id, ...snapshot.data()})
      }else{
        console.log('Course Notfound')
        toast.error('Course Not Found')
        navigate('/courses')

      }
    }catch(err){
      console.log(err.message)
      toast.err(err.message)
    }
  };

  useEffect(()=>{
    getCourse()
  },[id])

  if(!course) return <div>Loading...</div>

  return (
    <div>
      <div>
        <img
          src={course.courseImagePath}
          alt=""
          className="w-full cover h-102 rounded-4xl object-cover"
        />
      </div>
      <h2 className="font-bold text-3xl  text-center py-5">{course.title}</h2>
      <p className="text-center text-xl text-gray-700">{course.description}</p>
      <div className="flex justify-between px-5 pb-2 bg-gray-300 rounded-2xl p-2 mt-5">
        <div className="flex gap-2">
          <span className="text-gray-500">Course Uploaded By</span>
          <h3 className="font-bold">{userData?.firstName}</h3>
        </div>
        <p className=" text-xl">${course.price}</p>
      </div>
      <div className="p-20">
        <iframe
          className="w-full h-[500px] rounded-xl"
          src={course.video}
          title="Course Video"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default CourseDetails
