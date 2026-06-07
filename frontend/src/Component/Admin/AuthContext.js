import React, { createContext, useContext, useState, useEffect } from "react";

const AdminAuthContext = createContext();
export const useAdminAuth = () => useContext(AdminAuthContext);

export const AdminAuthProvider = ({ children }) => {
  const [adminId, setAdminId] = useState(null);

  useEffect(() => {
    const storedId = localStorage.getItem("adminId");
    if (storedId) setAdminId(storedId);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ adminId, setAdminId }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export default AdminAuthContext;
