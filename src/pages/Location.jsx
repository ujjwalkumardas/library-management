import React, { useState } from "react";

export default function Location() {
  const campuses = [
    {
      id: 1,
      name: "SIT College, Sitamarhi",
      latitude: 25.55194,
      longitude: 85.54462,
      address: "SIT College, Sitamarhi, Bihar, India",
    },
    {
      id: 2,
      name: "Madhepura Campus",
      latitude: 25.5941,
      longitude: 85.1376,
      address: "Madhepura, Bihar, India",
    },
    {
      id: 3,
      name: "Purnea Campus",
      latitude: 26.1209,
      longitude: 85.3647,
      address: "Purnea, Bihar, India",
    },
  ];

  const [selectedCampus, setSelectedCampus] = useState(campuses[0]);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* ================= HEADER ================= */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            📍 Campus Locations
          </h1>
          <p className="text-gray-500 mt-2">
            View library locations across campuses
          </p>
        </div>

        {/* ================= CAMPUS SELECTOR ================= */}
        <div className="flex flex-wrap justify-center gap-4">
          {campuses.map((campus) => (
            <button
              key={campus.id}
              onClick={() => setSelectedCampus(campus)}
              className={`
                px-5 py-2 rounded-xl font-medium
                transition-all duration-200
                ${
                  selectedCampus.id === campus.id
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-gray-700 border hover:bg-gray-100"
                }
              `}
            >
              {campus.name}
            </button>
          ))}
        </div>

        {/* ================= MAP + DETAILS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* 🗺️ Embedded Google Map */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-scaleIn">
            <iframe
              title="Google Map"
              src={`https://maps.google.com/maps?q=${selectedCampus.latitude},${selectedCampus.longitude}&z=15&output=embed`}
              className="w-full h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* 📍 Location Details */}
          <div className="bg-white p-8 rounded-2xl shadow-lg animate-scaleIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {selectedCampus.name}
            </h2>

            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between">
                <span className="font-semibold">Latitude:</span>
                <span>{selectedCampus.latitude}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Longitude:</span>
                <span>{selectedCampus.longitude}</span>
              </div>

              <div>
                <p className="font-semibold mb-1">Address:</p>
                <p className="text-gray-600">
                  {selectedCampus.address}
                </p>
              </div>

              <a
                href={`https://www.google.com/maps?q=${selectedCampus.latitude},${selectedCampus.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-block mt-4
                  px-6 py-3 rounded-xl
                  bg-blue-600 text-white font-semibold
                  hover:bg-blue-700
                  transition
                "
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
