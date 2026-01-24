import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// Create Context
const UserContext = createContext();

// API
const API_URL = "http://localhost:5000/api/users";

// Provider Component
export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch all users
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await axios.get(API_URL);
            setUsers(response.data);
        }
        catch (err) {
            setError('Failed to fetch users');
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    // Create User
    const createUser = async (userData) => {
        try {
            setError("");
            const response = await axios.post(API_URL, userData);
            setUsers([response.data.user, ...users]);
            return { success: true, message: "User Created successfully" };
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to create user';
            setError(errorMsg);
            return { success: false, message: errorMsg };
        }
    };

    // Update user
    const updateUser = async (id, userData) => {
        try {
            setError("");
            const response = await axios.put(`${API_URL}/${id}`, userData);
            setUsers(users.map(user => 
                user._id === id ? response.data.user : user
            ));
            return { success: true, message: "User Updated Successfully" };
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to update user';
            setError(errorMsg);
            return { success: false, message: errorMsg };
        }
    };

    // Delete User
    const deleteUser = async (id) => {
        try {
            setError("");
            await axios.delete(`${API_URL}/${id}`);
            setUsers(users.filter(user => user._id !== id));
            return { success: true, message: "User deleted successfully" };
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to delete user';
            setError(errorMsg);
            return { success: false, message: errorMsg };
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const value = {
        users,
        loading,
        error,
        setError,
        fetchUsers,
        createUser,
        updateUser,
        deleteUser
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

// Custom Hook to use the UserContext
export const useUsers = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUsers must be used within a UserProvider');
    }
    return context;
};