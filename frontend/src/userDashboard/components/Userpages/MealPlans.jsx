import React, { useState } from 'react';
import { CalendarDays, PlusCircle, Eye, Edit, Trash2} from 'lucide-react';
import SideNav from '../../components/SideNav';
const MealPlans = () => {
  const [mealPlans, setMealPlans] = useState([
    { id: 1, name: 'Healthy Weekday Meals', startDate: '2025-08-05', endDate: '2025-08-09', recipesCount: 15, status: 'Active' },
    { id: 2, name: 'Weekend BBQ Feast', startDate: '2025-08-10', endDate: '2025-08-11', recipesCount: 6, status: 'Upcoming' },
    { id: 3, name: 'Vegetarian Challenge', startDate: '2025-07-20', endDate: '2025-07-27', recipesCount: 21, status: 'Completed' },
  ]);

  const handleCreateNew = () => {
    alert('Creating a new meal plan...');
    // In a real app, this would navigate to a form for creating a new plan
  };

  const handleViewPlan = (id) => {
    alert(`Viewing meal plan ${id}`);
    // Navigate to a detailed view of the meal plan
  };

  const handleEditPlan = (id) => {
    alert(`Editing meal plan ${id}`);
    // Navigate to an edit form for the meal plan
  };

  const handleDeletePlan = (id) => {
    if (window.confirm("Are you sure you want to delete this meal plan?")) {
      setMealPlans(mealPlans.filter(plan => plan.id !== id));
    }
  };

  return (
    <div>
        <SideNav/>
           <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <CalendarDays className="mr-3 text-blue-600" size={36} /> Meal Plans
      </h1>

      <div className="flex justify-between items-center mb-6">
        <p className="text-lg text-gray-600">Manage your weekly and monthly meal schedules.</p>
        <button
          onClick={handleCreateNew}
          className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          <PlusCircle size={20} className="mr-2" /> Create New Plan
        </button>
      </div>

      {mealPlans.length === 0 ? (
        <p className="text-gray-600 text-center text-lg mt-10">You don't have any meal plans yet. Start by creating one!</p>
      ) : (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plan Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recipes
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mealPlans.map((plan) => (
                <tr key={plan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {plan.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {plan.startDate} to {plan.endDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {plan.recipesCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`
                      px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                      ${plan.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                      ${plan.status === 'Upcoming' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${plan.status === 'Completed' ? 'bg-gray-100 text-gray-800' : ''}
                    `}>
                      {plan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleViewPlan(plan.id)}
                      className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-gray-100" title="View"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleEditPlan(plan.id)}
                      className="text-green-600 hover:text-green-900 ml-2 p-2 rounded-full hover:bg-gray-100" title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDeletePlan(plan.id)}
                      className="text-red-600 hover:text-red-900 ml-2 p-2 rounded-full hover:bg-gray-100" title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </div>
 
  );
};

export default MealPlans;
