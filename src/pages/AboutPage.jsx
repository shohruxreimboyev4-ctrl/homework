import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AboutPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/akabab/superhero-api/0.2.0/api/all.json"
    )
      .then((res) => res.json())
      .then((json) => setUsers(json.slice(0, 10))) // 10 ta
      .catch((err) => console.log("ERROR:", err));
  }, []);

  return (
    <div>
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-center">Our Heroes</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((hero) => (
              <div
                key={hero.id}
                className="border p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 bg-white"
              >
                <h2 className="font-bold text-xl mb-2">{hero.name}</h2>
                <p className="text-gray-700 mb-1">
                  Publisher: {hero.biography.publisher}
                </p>
                <p className="text-gray-600">Gender: {hero.appearance.gender}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
