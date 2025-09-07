import React from 'react'

export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12 h-full ">
                        <img
                            src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg"
                            alt="image"
                            className="rounded-xl shadow-2xl border-4  object-cover w-full h-100"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                            React development is carried out by passionate developers
                        </h2>
                        <p className="mt-6 text-gray-600">
                            React is a popular JavaScript library for building fast and interactive user interfaces. It allows developers to create reusable components and manage application state efficiently.!
                        </p>
                        <p className="mt-4 text-gray-600">
                            With a vibrant community and a rich ecosystem, React continues to evolve, making it a top choice for modern web development projects around the world.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
