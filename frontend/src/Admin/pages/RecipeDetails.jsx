import { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AdminRecipeDetails = () => {
  const { token } = useSelector(state => state.auth); // use state.auth, not recipe
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/recipe/recipe-details/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const fetchedRecipe = res.data.recipeDetails;
        if (!fetchedRecipe) {
          setError("No Recipe Found!");
          return;
        }

        setRecipe(fetchedRecipe);
        setError("");
      } catch (e) {
        console.log(e);
        setError(e.response?.data?.message || "Failed to fetch recipe details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchRecipeDetails();
  }, [id, token]);

  if (loading) {
    return <div className="text-center p-5 text-blue-600">Loading recipe details...</div>;
  }

  if (error) {
    return <div className="text-center p-5 text-red-600">{error}</div>;
  }

  if (!recipe) {
    return <div className="text-center p-5 text-gray-500">No recipe to display.</div>;
  }

  return (
    <div className="px-4 py-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Recipe Details</h2>

      <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Image */}
        {recipe.image ? (
          <img
            src={`http://localhost:5000/uploads/${recipe.image}`}
            alt={recipe.title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
            No Image Available
          </div>
        )}

        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            {recipe.title}
          </h3>

          {recipe.ingredients && (
            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-1">Ingredients:</h4>
              <p className="text-gray-600">{recipe.ingredients}</p>
            </div>
          )}

          <div className="mb-4">
            <h4 className="font-medium text-gray-700 mb-1">Instructions:</h4>
            <p className="text-gray-600">{recipe.instructions}</p>
          </div>

          {recipe.videos && (
            <div className="mt-6">
              <iframe
                src={recipe.videos.replace(/"/g, "")}
                title="Recipe Video"
                className="w-full h-64 rounded-md"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminRecipeDetails;
