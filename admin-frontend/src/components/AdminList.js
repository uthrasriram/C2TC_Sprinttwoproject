import React, { useEffect, useState } from "react";
import { getAdmins, deleteAdmin } from "../api";
import { Link } from "react-router-dom";
import styled from "styled-components";

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
`;

const GlassCard = styled.div`
  background: rgba(255,255,255,0.25);
  box-shadow: 0 4px 16px 0 rgba(31,38,135,0.3);
  border-radius: 20px;
  backdrop-filter: blur(5.5px);
  border: 1px solid rgba(255,255,255,0.18);
  padding: 2rem;
  margin: 0.5rem;
  transition: transform 0.25s;
  &:hover { transform: scale(1.02) }
`;

const Button = styled.button`
  margin-right: 1rem;
  background: #80deea;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 0.9rem;
  font-weight: bold;
  color: #555;
  &.delete {
    background: #ef5350;
    color: white;
  }
`;

function AdminList() {
  const [admins, setAdmins] = useState([]);

  const fetchAdmins = async () => {
    const res = await getAdmins();
    setAdmins(res.data);
  };

  useEffect(() => { fetchAdmins(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this admin?")) {
      try {
        await deleteAdmin(id);
        fetchAdmins();
      } catch (err) {
        alert("Failed to delete admin. " + (err?.response?.data?.message || ''));
      }
    }
  };

  return (
    <>
      <h3 style={{marginBottom:"1.5rem"}}>All Admins</h3>
      <CardGrid>
        {admins.map(admin => (
          <GlassCard key={admin.adminId}>
            <strong>ID:</strong> {admin.adminId}<br/>
            <strong>Name:</strong> {admin.adminName}<br/>
            <strong>Email:</strong> {admin.email}<br/>
            <strong>Password:</strong> {admin.password}<br/>
            <strong>Phone:</strong> {admin.phone}<br/>
            <strong>Role:</strong> {admin.role}<br/>
            <strong>Status:</strong> {admin.status}<br/>
            <Button as={Link} to={`/edit/${admin.adminId}`}>Edit</Button>
            <Button className="delete" onClick={() => handleDelete(admin.adminId)}>Delete</Button>
          </GlassCard>
        ))}
      </CardGrid>
    </>
  );
}

export default AdminList;