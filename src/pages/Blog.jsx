import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Blog = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/json-iterator/test-data/master/large-file.json"
    )
      .then((res) => res.json())
      .then((json) => setPosts(json.slice(0, 12))) // 12 ta blog
      .catch((err) => console.log("ERROR:", err));
  }, []);

  return (
    <div>
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-center">Blog Posts</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, index) => (
              <div
                key={index}
                className="border p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 bg-white"
              >
                <h3 className="font-semibold text-lg mb-2">{post.message}</h3>
                <p className="text-gray-700">ID: {post.id}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
