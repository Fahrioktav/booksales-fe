import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { showAuthor, updateAuthor } from "../../../_services/authors";

export default function AuthorEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPhoto, setCurrentPhoto] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: null,
    _method: "PUT",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const authorData = await showAuthor(id);
        setFormData({
          name: authorData.name,
          bio: authorData.bio,
          _method: "PUT",
        });
        setCurrentPhoto(authorData.photo);
      } catch (error) {
        console.error("Error fetching author:", error);
        alert("Error loading author data");
        navigate("/admin/authors");
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === "photo") {
      setFormData({
        ...formData,
        photo: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();
      for (const key in formData) {
        if (key === "photo" && !formData[key]) continue;
        payload.append(key, formData[key]);
      }

      // Debug: Log the payload
      for (let [key, value] of payload.entries()) {
        console.log(`${key}: ${value}`);
      }

      await updateAuthor(id, payload);
      navigate("/admin/authors");
    } catch (error) {
      console.error("Error details:", error.response?.data);
      alert(error.response?.data?.message || "Error updating author");
    }
  };

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="max-w px-4 py-8 mx-auto lg:py-16">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
          Edit Author
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
            <div className="sm:col-span-2">
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                placeholder="Author Name"
                required
              />
            </div>
            
            <div className="sm:col-span-2">
              {currentPhoto && (
                <div className="mb-4">
                  <p className="mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Current Photo:
                  </p>
                  <img
                    src={`http://127.0.0.1:8000/storage/${currentPhoto}`}
                    alt="Current author"
                    className="w-32 h-32 object-cover rounded-full"
                  />
                </div>
              )}
              <label
                htmlFor="photo"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                New Photo (optional)
              </label>
              <input
                type="file"
                name="photo"
                id="photo"
                onChange={handleChange}
                accept="image/*"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full cursor-pointer dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="bio"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Biography
              </label>
              <textarea
                name="bio"
                id="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                placeholder="Author Biography"
                required
              ></textarea>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              type="submit"
              className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
            >
              Update Author
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/authors")}
              className="text-gray-600 inline-flex items-center hover:text-white border border-gray-600 hover:bg-gray-600 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-gray-500 dark:text-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-900"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}