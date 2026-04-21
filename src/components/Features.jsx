import React from 'react'

const Features = () => {

  const featuresdata = [
    {
      title: "Made by Experts",
      description:
        "Our programming languages courses are meticulously crafted and taught by industry experts who bring years of practical experience",
      image: "assets/userimage.png",
    },
    {
      title: "Career Opportunities",
      description:
        "Benefit from our job placement assistance services that connects qualified learners with relevant career path ",
      image: "assets/briefcase.png",
    },
    {
      title: "Collaboration",
      description:
        "Study at their own pace and on their own schedule, which is ideal for those who have work, family, or other commitments",
      image: "assets/teacher.png",
    },
  ];



  return (
    <div className="container mx-auto my-6">
      <div className="grid md:grid-cols-3 gap-8 p-6 ">
        {featuresdata.map((item, index) => (
          <div key={index} className="bg-[#F5F5F5] p-8 rounded-2xl space-y-8 relative">
            <h2 className="text-2xl font-bold">{item.title}</h2>
            <h5>{item.description}</h5>
            <img
              src={item.image}
              alt={item.title}
              className=" w-12  absolute bottom-4 right-4 "
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features
