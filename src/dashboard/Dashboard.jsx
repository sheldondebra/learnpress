import React from 'react'

const Dashboard = () => {
  
  return (
    <div className="p-10 ">
      <div className="border-b border-gray-400 pb-3 ">
        <h2 className="text-2xl font-bold mb-2">Welcome to Learnflow</h2>
        <p className="text-gray-400">
          Learn at your own pace with lifetime access on mobile and desktop.
        </p>
      </div>
      <div className="p-4">
        <h3>Let’s continue Learning!</h3>
        <div className="flex gap-4 mt-5 w-full">
          <div className="flex bg-white rounded-xl shadow-sm">
            <img
              src="/assets/Course1.jpg"
              alt="courseone"
              className="w-20 rounded-l-xl object-cover"
            />
            <div className="p-4 ">
              <p className="text-gray-500 text-sm mb-2">
                Introduction to CSS language
              </p>
              <h3 className="">
                Learn different programming languages and its usefulness
              </h3>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div
                  className="bg-secondary h-2 rounded-full transition-all"
                  style={{ width: "80%" }}
                ></div>
              </div>
            </div>
          </div>
          <div className="flex bg-white rounded-xl shadow-sm">
            <img
              src="/assets/Javascript.jpg"
              alt="courseone"
              className="w-20 rounded-l-xl object-cover"
            />
            <div className="p-4 ">
              <p className="text-gray-500 text-sm mb-2">
                Introduction to JavaScript language
              </p>
              <h3>Learn different programming languages and its usefulness</h3>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div
                  className="bg-secondary h-2 rounded-full transition-all"
                  style={{ width: "80%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard
