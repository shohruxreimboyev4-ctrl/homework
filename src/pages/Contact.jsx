import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
  const [dogs, setDogs] = useState([]);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random/12")
      .then((res) => res.json())
      .then((json) => setDogs(json.message))
      .catch((err) => console.log("ERROR:", err));
  }, []);

  return (
    <div>
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-center">Cute Dogs</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dogs.map((img, i) => (
              <div
                key={i}
                className="border rounded-xl p-4 shadow-md hover:shadow-lg transition duration-300 bg-white"
              >
                <img
                  src={img}
                  alt="dog"
                  className="w-full h-48 object-cover rounded-md"
                />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
