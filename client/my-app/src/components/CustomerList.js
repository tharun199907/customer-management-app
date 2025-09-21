import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({ name: "", email: "" });
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingCustomer) {
      setEditingCustomer({ ...editingCustomer, [name]: value });
    } else {
      setNewCustomer({ ...newCustomer, [name]: value });
    }
  };

  const addCustomer = async () => {
    try {
      await axios.post("http://localhost:5000/customers", newCustomer);
      setNewCustomer({ name: "", email: "" });
      fetchCustomers();
    } catch (err) {
      console.error("Error adding customer:", err);
    }
  };

  const updateCustomer = async () => {
    try {
      await axios.put(
        `http://localhost:5000/customers/${editingCustomer.id}`,
        editingCustomer
      );
      setEditingCustomer(null);
      fetchCustomers();
    } catch (err) {
      console.error("Error updating customer:", err);
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/customers/${id}`);
      fetchCustomers();
    } catch (err) {
      console.error("Error deleting customer:", err);
    }
  };

  return (
    <div>
      <h2>Customers</h2>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={editingCustomer ? editingCustomer.name : newCustomer.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={editingCustomer ? editingCustomer.email : newCustomer.email}
          onChange={handleChange}
        />
        {editingCustomer ? (
          <button onClick={updateCustomer}>Update Customer</button>
        ) : (
          <button onClick={addCustomer}>Add Customer</button>
        )}
        {editingCustomer && (
          <button onClick={() => setEditingCustomer(null)}>Cancel</button>
        )}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>
                <button onClick={() => setEditingCustomer(customer)}>
                  Edit
                </button>
                <button onClick={() => deleteCustomer(customer.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;
