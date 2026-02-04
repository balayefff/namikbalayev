import { useState } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/router";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      if (!response.ok) {
        throw new Error("Invalid password");
      }
      const data = await response.json();
      localStorage.setItem("adminToken", data.token);
      router.push("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Admin Login">
      <section className="page-hero">
        <p className="eyebrow">Admin Access</p>
        <h1>Sign in</h1>
        <p>Use your secure password to manage restaurant content.</p>
      </section>
      <section className="section admin">
        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && <p className="form__error">{error}</p>}
          <button type="submit" className="button">
            Enter dashboard
          </button>
        </form>
      </section>
    </Layout>
  );
}
