import React, { useState } from 'react';
import { useUsers } from '../../Context/UserContext';
import './dashboard.css';

const Dashboard = () => {
    const { users, loading, error, setError, createUser, updateUser, deleteUser } = useUsers();
    
    const [formData, setFormData] = useState({ name: '', email: '', age: '' });
    const [editId, setEditId] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name || !formData.email || !formData.age) {
            setError('Please fill all fields');
            return;
        }

        let result;
        if (editId) {
            result = await updateUser(editId, formData);
        } else {
            result = await createUser(formData);
        }

        if (result.success) {
            alert(result.message);
            setFormData({ name: '', email: '', age: '' });
            setEditId(null);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        const result = await deleteUser(id);
        if (result.success) {
            alert(result.message);
        }
    };

    const handleEdit = (user) => {
        setFormData({ name: user.name, email: user.email, age: user.age });
        setEditId(user._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancel = () => {
        setFormData({ name: '', email: '', age: '' });
        setEditId(null);
        setError('');
    };

    return (
        <div className="dashboard-container">
            <h1>MERN CRUD Dashboard</h1>
            
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-section">
                <h2>{editId ? 'Edit User' : 'Add New User'}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Age"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                    <div className="button-group">
                        <button type="submit">{editId ? 'Update' : 'Create'}</button>
                        {editId && <button type="button" onClick={handleCancel}>Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="table-section">
                <h2>Users List</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : users.length === 0 ? (
                    <p>No users found. Add one above!</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.age}</td>
                                    <td>
                                        <button className="edit-btn" onClick={() => handleEdit(user)}>
                                            Edit
                                        </button>
                                        <button className="delete-btn" onClick={() => handleDelete(user._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Dashboard;