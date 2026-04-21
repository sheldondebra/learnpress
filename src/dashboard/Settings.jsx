import React, { useEffect, useState } from "react";
import { useAuth } from "../Context/Context";
import { auth, db } from "../lib/firebase";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { IoEyeOff, IoEyeOutline, IoRemoveCircle } from "react-icons/io5";
import Button from "../components/Button";
import uploadToCloudinary from "../utils/uploadToCloudinary";

const Settings = () => {
  const authContext = useAuth();

  if (!authContext.userData) {
    return <p>Loading</p>;
  }

  const { userData, setUserData } = authContext;
  const [firstName, setFirstName] = useState(userData?.firstName || "");
  const [lastName, setLastName] = useState(userData?.lastName || "");
  const [username, setUsername] = useState(userData?.username || "");
  const [email, setEmail] = useState(authContext.user?.email || "");
  const [password, setPassword] = useState(authContext.user?.password || "");
  const [showPassword, setShowPassword] = useState(false);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [uploading, setUploading] = useState(false);
  const [progess, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const saveUserInfo = async (e) => {
    e.preventDefault();
    const user = authContext.user;

    if (!user) return;

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          email,
          firstName,
          lastName,
          username,
        },
        { merge: true },
      );
      setUserData({
        ...userData,
        email,
        firstName,
        lastName,
        username,
      });
      toast.success("Profile Updated");
    } catch (err) {
      console.log(err);
      toast.error(`Error: ${err.message}`);
    }
  };

  const handleImageUpoad = async () => {
    if (!image) return;
    try {
      setUploading(true);
      setProgress(0);

      const imageUrl = await uploadToCloudinary(image, setProgress);

      await updateDoc(doc(db, "users", authContext.user.uid), {
        photoURL: imageUrl,
      });
      setUserData({
        ...userData,
        photoURL: imageUrl,
      });
      toast.success("Profile picture uploaded Sucessfully");
      setImage(null);
      setPreview(null);
    } catch (err) {
      console.log(err);
      toast.error("upload failed" + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-3xl text-black border-b border-gray-400 pb-3 mb-4">
        Edit Profile
      </h2>
      <p className="mb-5">Edit Details</p>
      <div>
        <form onSubmit={saveUserInfo} className="space-y-5 p-5">
          <div>
            <label htmlFor="">
              First Name
              <span className="text-sm text-gray-500">(Required)</span>
            </label>
            <input
              placeholder="John Doh"
              className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="">
              Last Name
              <span className="text-sm text-gray-500">(Required)</span>
            </label>
            <input
              placeholder="John Doh"
              className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="">
              Nickname &nbsp;
              <span className="text-sm text-gray-500">(Required)</span>
            </label>
            <input
              placeholder="johndoeh"
              className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <h3>Login Information</h3>
            <div className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3 flex justify-between items-center">
              <input
                type={showPassword ? "text" : "password"}
                value={authContext.user?.password}
              />
              {showPassword ? (
                <IoEyeOff onClick={() => setShowPassword(!showPassword)} />
              ) : (
                <IoEyeOutline onClick={() => setShowPassword(!showPassword)} />
              )}
            </div>
          </div>
          <div>
            <label htmlFor="">
              Email &nbsp;
              <span className="text-sm text-gray-500">(Required)</span>
            </label>
            <input
              type="email"
              placeholder="johndoeh"
              className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3"
              value={authContext.user?.email}
              onChange={(e) => setEmail(e.target.value)}
              disabled
            />
          </div>
          <div>
            <label htmlFor="">Upload a Profile Picture</label>
            <input
              type="file"
              accept="image/*"
              className="w-full p-3 border rounded-2xl border-gray-300 bg-gray-100 mt-3"
              onChange={(e) => {
                const file = e.target.files[0];
                setImage(file);
                file && setPreview(URL.createObjectURL(file));
              }}
            />

            <div>
              <img
                src={preview || "/assets/nouser.webp"}
                alt="preview"
                className="w-15 h-15  object-cover  border-0 rounded-full mt-2"
              />
              {uploading && (
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${progess}%` }}
                  ></div>
                </div>
              )}
              <div className="flex ">
                <IoRemoveCircle
                  className="text-red-500 text-3xl -mt-3 cursor-pointer"
                  onClick={() => {
                    setPreview(null);
                    setImage(null);
                  }}
                />
                <button
                  onClick={handleImageUpoad}
                  className=" border px-5 py-1 rounded-3xl bg-black text-white"
                >
                  Upload Image
                </button>
              </div>
            </div>
          </div>
          <Button lable="Update Profile" virante="secondary" type="submit" />
        </form>
      </div>
    </div>
  );
};

export default Settings;
