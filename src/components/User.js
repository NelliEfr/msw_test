// src/components/User.js
import { useEffect, useState } from "react";

export function User() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/user")
      .then(res => {
        if (!res.ok) throw new Error("error");
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <span>Loading...</span>;
  if (error) return <span>Error</span>;

  return <span>{user.name}</span>;
}