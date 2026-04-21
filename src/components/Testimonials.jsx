import React from 'react'

const Testimonials = () => {

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Designer",
      image: "https://i.pravatar.cc/42?img=1",
      message:
        "This platform completely transformed how I learn new languages. The instructors break things down so clearly, and the pacing feels just right. I’ve tried other apps before, but nothing has kept me this consistent.",
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      image: "https://i.pravatar.cc/42?img=2",
      message: "Super interactive and easy to follow.",
    },
    {
      name: "Amina Hassan",
      role: "Marketing Specialist",
      image: "https://i.pravatar.cc/42?img=3",
      message:
        "I love how practical the lessons are. It’s not just theory—you actually learn how to use the language in real conversations, which made a huge difference for me.",
    },
    {
      name: "David Martinez",
      role: "Entrepreneur",
      image: "https://i.pravatar.cc/42?img=4",
      message:
        "Being able to learn at my own pace while still getting structured guidance is exactly what I needed. The flexibility makes it easy to stay consistent even with a busy schedule.",
    },
    {
      name: "Emily Carter",
      role: "Student",
      image: "https://i.pravatar.cc/42?img=5",
      message: "Simple, clear, and effective.",
    },
    {
      name: "James Wilson",
      role: "Business Analyst",
      image: "https://i.pravatar.cc/42?img=6",
      message:
        "Honestly one of the best learning platforms I’ve used. The interface is clean, the lessons are well-structured, and I can actually see my progress over time. That keeps me motivated.",
    },
    {
      name: "Fatima Ali",
      role: "Content Creator",
      image: "https://i.pravatar.cc/42?img=7",
      message:
        "The community aspect makes a big difference. It feels like you're learning with others instead of doing it alone.",
    },
    {
      name: "Daniel Kim",
      role: "UX Researcher",
      image: "https://i.pravatar.cc/42?img=8",
      message: "Clean UI. Great instructors.",
    },
    {
      name: "Olivia Brown",
      role: "Teacher",
      image: "https://i.pravatar.cc/42?img=9",
      message:
        "As a teacher, I really appreciate how well the content is structured. It’s easy to follow, logically organized, and actually engaging. I’ve even picked up ideas I can use in my own teaching.",
    },
    {
      name: "Noah Williams",
      role: "Freelancer",
      image: "https://i.pravatar.cc/42?img=10",
      message:
        "Flexible and actually enjoyable. Learning finally feels like something I want to do, not something I have to do.",
    },
    {
      name: "Sophia Garcia",
      role: "HR Manager",
      image: "https://i.pravatar.cc/42?img=11",
      message:
        "Perfect for busy professionals. I can jump in, learn something valuable, and get back to work without feeling overwhelmed.",
    },
    {
      name: "Liam Anderson",
      role: "Photographer",
      image: "https://i.pravatar.cc/42?img=12",
      message:
        "The real-world examples and scenarios make everything easier to understand. It doesn’t feel abstract—it feels usable.",
    },
  ];



  return (
    <div className="bg-[#1E1E1E] py-52  ">
      <div className="mx-auto w-full containter items-center flex flex-col  ">
        <div className="mb-18 text-center text-white space-y-6">
          <h1>Learners like you achieve their goals through our courses</h1>
          <p>
            We believe everyone has something to give. Share your skills &
            experience with students around the world by teaching free or paid.
          </p>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-4 space-y-3 container ">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="border break-inside-avoivd rounded-xl p-6 border-gray-500/50 "
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h3 className="font-bold text-gray-100">{item.name}</h3>
                  <p className="text-sm text-gray-400">{item.role}</p>
                </div>
              </div>
              <p className="text-gray-300">{item.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials
