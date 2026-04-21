import axios from "axios";

const uploadToCloudinary = async (file, setProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "profile_pics");
  formData.append("cloud_name", "dshhcmm8p");

  const res = await axios.post(
    `https://api.cloudinary.com/v1_1/dshhcmm8p/image/upload`,
    formData,
    {
      onUploadProgress: (progressEvent) => {
        if (setProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          setProgress(percentCompleted);
        }
      },
    },
  );
  return res.data.secure_url;
};

export default uploadToCloudinary;
