import { useState } from 'react';
import {  Settings, LayoutDashboard, Bell, Lock} from 'lucide-react';
import SideNav from '../../components/SideNav';

const Setting = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    alert('Settings saved successfully!');
    // In a real app, send settings to backend
  };

  return (
    <div>
        <SideNav/>
        <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <Settings className="mr-3 text-blue-600" size={36} /> Settings
      </h1>

      <form onSubmit={handleSaveSettings} className="space-y-8">
        {/* General Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <LayoutDashboard className="mr-2 text-blue-500" size={24} /> General Settings
          </h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="default-view" className="block text-sm font-medium text-gray-700 mb-1">Default Dashboard View</label>
              <select
                id="default-view"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
              >
                <option>Recent Activity</option>
                <option>My Recipes</option>
                <option>Meal Plans</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="dark-mode" className="text-sm font-medium text-gray-700">Enable Dark Mode</label>
              <label htmlFor="dark-mode" className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="dark-mode"
                  className="sr-only peer"
                  checked={darkModeEnabled}
                  onChange={() => setDarkModeEnabled(!darkModeEnabled)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ml-3 text-sm font-medium text-gray-900">{darkModeEnabled ? 'On' : 'Off'}</span>
              </label>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Bell className="mr-2 text-purple-500" size={24} /> Notification Settings
          </h2>
          <div className="flex items-center justify-between">
            <label htmlFor="notifications" className="text-sm font-medium text-gray-700">Receive Email Notifications</label>
            <label htmlFor="notifications" className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                id="notifications"
                className="sr-only peer"
                checked={notificationsEnabled}
                onChange={() => setNotificationsEnabled(!notificationsEnabled)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              <span className="ml-3 text-sm font-medium text-gray-900">{notificationsEnabled ? 'On' : 'Off'}</span>
            </label>
          </div>
          <p className="text-xs text-gray-500 mt-2">Get updates on new features, recipe recommendations, and meal plan reminders.</p>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Lock className="mr-2 text-green-500" size={24} /> Privacy Settings
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="data-sharing" className="text-sm font-medium text-gray-700">Share Anonymous Usage Data</label>
              <label htmlFor="data-sharing" className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="data-sharing" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ml-3 text-sm font-medium text-gray-900">Off</span>
              </label>
            </div>
            <p className="text-xs text-gray-500">Help us improve the app by sharing anonymous usage statistics.</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          Save Settings
        </button>
      </form>
    </div>
    </div>
  );
};

export default Setting;
