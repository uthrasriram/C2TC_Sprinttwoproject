import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAdminById, updateAdmin } from "../api";
import styled from "styled-components";

const EditWrapper = styled.div`
  max-width: 500px;
  margin: 3rem auto;
  padding: 2rem;
  background: rgba(255,255,255,0.24);
  border-radius: 18px;
  box-shadow: 0 5px 27px 0 rgba(31,38,135,0.13);
  backdrop-filter: blur(6px);
`;

function EditAdmin() {
  const { id } = useParams();
  const [form, setForm] = useState({
    adminId: "",
    adminName: "",
    email: "",
    password: "",
    phone: "",
    role: "",
    status: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getAdminById(id).then(res => {
      setForm({
        ...res.data,
        adminId: res.data.adminId ?? "",
        adminName: res.data.adminName ?? "",
        email: res.data.email ?? "",
        password: res.data.password ?? "",
        phone: res.data.phone ?? "",
        role: res.data.role ?? "",
        status: res.data.status ?? ""
      });
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAdmin(form.adminId, form); // send the full form object, including adminId
      navigate("/home");
    } catch (error) {
      setError("Update failed. Please check inputs.");
    }
  };

  return (
    <EditWrapper>
      <h2>Edit Admin</h2>
      <form onSubmit={handleSubmit}>
        <input name="adminId" placeholder="Admin ID" value={form.adminId} disabled /><br/><br/>
        <input name="adminName" placeholder="Admin Name" value={form.adminName} onChange={handleChange} required /><br/><br/>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br/><br/>
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br/><br/>
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required /><br/><br/>
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} required /><br/><br/>
        <input name="status" placeholder="Status" value={form.status} onChange={handleChange} required /><br/><br/>
        <button type="submit">Update</button>
      </form>
      {error && <p style={{color:"red"}}>{error}</p>}
    </EditWrapper>
  );
}
export default EditAdmin;