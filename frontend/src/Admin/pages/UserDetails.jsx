import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import { User, Mail, Briefcase } from 'lucide-react';
import Header from "../components/reuseables/Header";
import { SideBar } from '../components/reuseables/SideBar';

export default function UserDetails() {
    const { token } = useSelector(state => state.auth);
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const { id } = useParams();

    useEffect(() => {
        const fetchUserDetails = async () => {
            try {
                setLoading(true)
                const res = await axios.get(
                    `${import.meta.env.VITE_API_BASE_URL}/api/user/user-details/${id}`,
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
                );
                // Corrected key to match the API response.
                // Assuming it's `userDetails` (lowercase 'd').
                const fetchedUser = res.data.userDetails;

                if (!fetchedUser) {
                    setError("No user found");
                    return
                }
                setUser(fetchedUser);
                setError("")

            } catch (e) {
                console.log(e);
                setError(
                    e.response?.data?.message || "Failed to fetch user details"
                )
            } finally {
                setLoading(false)
            }
        };
        if (id) fetchUserDetails();
    }, [id, token]);
    
    // The conditional rendering for loading, error, and no user state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-xl text-gray-700">Loading user details.....</div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-xl text-red-600 font-medium">{error}</div>
            </div>
        );
    }
    
    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-xl text-gray-700">User not found.</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <SideBar />
            <div className="lg:ml-64 p-6">
                <div className="flex items-center space-x-4 mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">User Details</h1>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto mt-8">
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                            <User className="h-12 w-12 text-blue-500" />
                        </div>
                        <h2 className="text-2xl font-semibold text-gray-900">{user.name}</h2>
                        <p className="text-gray-500">{user.role}</p>
                    </div>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center space-x-3 text-gray-700">
                            <Mail className="h-5 w-5 text-gray-400" />
                            <span className="font-medium">Email:</span>
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-700">
                            <Briefcase className="h-5 w-5 text-gray-400" />
                            <span className="font-medium">Role:</span>
                            <span>{user.role}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-700">
                            <span className="font-medium">Role:</span>
                            <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    user.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}
                            >
                                {user.role}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
