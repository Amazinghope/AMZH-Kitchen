import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const EditRecipeAdmin = () => {
  const [editFormData, setEditFormData] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    video: ""
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  // const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    // Fetch existing recipe to pre-fill form
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/recipe/recipe-details/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const recipe = res.data.recipeDetails;
        setEditFormData({
          title: recipe.title || "",
          ingredients: recipe.ingredients || "",
          instructions: recipe.instructions || "",
          video: recipe.videos || "",
        });
        if (recipe.image) {
          setImagePreview(`${import.meta.env.VITE_API_BASE_URL}/uploads/${recipe.image}`);
        }
      } catch (err) {
        toast.error("Failed to fetch recipe data");
      }
    };

    if (id) fetchRecipe();
  }, [id, token,]);

  const handleEditFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      const file = files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    } else {
      setEditFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdateRecipe = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", editFormData.title);
    formData.append("ingredients", editFormData.ingredients);
    formData.append("instructions", editFormData.instructions);
    formData.append("video", editFormData.video);
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      await axios.patch(
        `http://localhost:5000/api/recipe/update-recipe/${id}`,
        formData,
                {
          headers: {
            Authorization: `Bearer ${token}`,
            
          },
  
        }
      );
      toast.success("Recipe updated successfully!");
      navigate(-1); // Go back
    } catch (error) {
      console.error(error);
      toast.error("Failed to update recipe");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Edit Recipe</h1>
      <form onSubmit={handleUpdateRecipe} encType="multipart/form-data">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={editFormData.title}
            onChange={handleEditFormChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Ingredients</label>
          <textarea
            name="ingredients"
            value={editFormData.ingredients}
            onChange={handleEditFormChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            rows="3"
            required
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Instructions</label>
          <textarea
            name="instructions"
            value={editFormData.instructions}
            onChange={handleEditFormChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            rows="4"
            required
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Video URL</label>
          <input
            type="url"
            name="video"
            value={editFormData.video}
            onChange={handleEditFormChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleEditFormChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {imagePreview && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Image Preview:</h3>
            <img
              src={imagePreview}
              alt="Selected"
              className="w-full h-auto rounded-md shadow"
            />
          </div>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="py-2 px-4 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
           onClick={handleUpdateRecipe}
            type="submit"
            className="py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditRecipeAdmin;
