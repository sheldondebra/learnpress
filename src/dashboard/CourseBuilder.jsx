import React, { useState } from "react";
import { AiOutlineCloudUpload } from "react-icons/ai";
import Button from "../components/Button";
import uploadToCloudinary from "../utils/uploadToCloudinary";
import { useAuth } from "../Context/Context";
import { toast } from "react-toastify";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../lib/firebase";

const CourseBUilder = () => {

  const authContext = useAuth()

  const [courseTitle, setCourseTitle] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [courseImage, setCourseImage] = useState(null);
  const [coursePrice, setCoursePrice] = useState("");
  const [video ,setVideo] = useState('')
  const [courseImageUploading, setCourseImageUploading] = useState(false);
  const [progess, setProgress] = useState(0);


  const convertToEmbed = (url)=>{
    if(!url.includes("watch?v=")) return url;
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  }

 

  const handleSubmit = async (e) =>{
    e.preventDefault();

     const videoURL = convertToEmbed(video);

   if(!authContext.user){
    toast.error('User not logged in')
    return
   }

    try{
      setCourseImageUploading(true);
      setProgress(0);

      let imageUrl = "";
      if(courseImage){
      imageUrl = await uploadToCloudinary(courseImage , setProgress);
      }

      await addDoc(collection(db,'courses'),{
            title: courseTitle,
            description: courseDescription,
            courseImagePath: imageUrl,
            price: coursePrice,
            video: videoURL,
            userId: authContext.user.uid,
            createdAt: new Date(),
      });
      toast.success("Course Image Uploaded")

      setCourseTitle("")
      setCourseDescription("")
      setCourseImage(null)
      setCoursePrice('')
      setVideo('')

    } catch(err){
      console.log(err.message)
      toast.error(`Error Updating ${err.message}`)
    } finally{
      setCourseImageUploading(false)
    }
  }

  return (
    <div className="p-10 mb-4">
      <h2 className="text-3xl font-bold">Create a new Course</h2>
      <div>
        <div className="card bg-white p-6 m-4 rounded-xl shadow">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xl ">Course Title</label>
              <input
                type="text"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                className=" bg-gray-200 border border-gray-300 w-full p-3 rounded-2xl mt-3"
                placeholder="Add Course Title"
              />
            </div>
            <div>
              <label className="text-xl ">Course Description</label>
              <textarea
                className=" bg-gray-200 border border-gray-300 w-full p-3 rounded-2xl mt-3"
                placeholder="Add Course Description"
                value={courseDescription}
                onChange={(e) => setCourseDescription(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xl ">Uplaod Youtube Link here </label>
              <input
                className=" bg-gray-200 border border-gray-300 w-full p-3 rounded-2xl mt-3"
                placeholder="Paste youtube ink here"
                value={video}
                onChange={(e) => setVideo(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xl ">Course Image</label>
              <div className="flex justify-between items-center bg-gray-200 border border-gray-300 w-full p-3 rounded-2xl mt-3">
                <span>
                  {courseImage ? courseImage.name : "Upload Course Image"}
                </span>
                <input
                  id="fileInput"
                  type="file"
                  className=" "
                  onChange={(e) => setCourseImage(e.target.files[0])}
                  placeholder="Add Course Title"
                />
                <AiOutlineCloudUpload className="bg-white rounded-full p-1 size-8" />
              </div>
            </div>
            <div>
              <label className="text-xl ">Add Price</label>
              <input
                type="number"
                className=" bg-gray-200 border border-gray-300 w-full p-3 rounded-2xl mt-3"
                placeholder="0.00"
                value={coursePrice}
                onChange={(e) => setCoursePrice(e.target.value)}
              />
            </div>
            <Button label="Add Course" variant="secondary" type="submit" />
          </form>
        </div>
      </div>
    </div>
  );
};

export default CourseBUilder;
