import { useEffect, useState } from "react";
import api from "../services/api";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/doctors");

      // Support common API response formats
      const data = response.data;

      if (Array.isArray(data)) {
        setDoctors(data);
      } else if (Array.isArray(data.doctors)) {
        setDoctors(data.doctors);
      } else if (Array.isArray(data.data)) {
        setDoctors(data.data);
      } else {
        setDoctors([]);
      }
    } catch (err) {
      console.error("Failed to fetch doctors:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to load doctors."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Doctors
        </h1>

        <p className="mt-1 text-gray-600">
          Manage hospital doctors and their availability.
        </p>
      </div>

      {loading && (
        <div className="rounded-lg border bg-white p-6 text-center">
          <p className="text-gray-600">Loading doctors...</p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-700">
            Unable to load doctors
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={fetchDoctors}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {doctors.length === 0 ? (
            <div className="rounded-lg border bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-gray-800">
                No doctors found
              </h2>

              <p className="mt-2 text-gray-500">
                There are currently no doctors registered in the system.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor._id || doctor.id || doctor.doctorId}
                  className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                      {getInitials(doctor.name)}
                    </div>

                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {doctor.name || "Unknown Doctor"}
                      </h2>

                      <p className="text-sm text-gray-500">
                        {doctor.specialization || "General Medicine"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Doctor ID
                      </span>

                      <span className="font-medium text-gray-800">
                        {doctor.doctorId || "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Department
                      </span>

                      <span className="font-medium text-gray-800">
                        {doctor.department || "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Experience
                      </span>

                      <span className="font-medium text-gray-800">
                        {doctor.experience
                          ? `${doctor.experience} years`
                          : "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Consultation
                      </span>

                      <span className="font-medium text-gray-800">
                        {doctor.consultationFee
                          ? `₹${doctor.consultationFee}`
                          : "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Phone
                      </span>

                      <span className="font-medium text-gray-800">
                        {doctor.phone || "N/A"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        Status
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          doctor.active !== false
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {doctor.active !== false
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "DR";
}