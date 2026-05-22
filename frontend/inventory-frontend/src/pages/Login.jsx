import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const doLogin = async (email, password) => {
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      login(response.data.token, response.data.role);
      navigate("/dashboard");
    } catch {
      alert("Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    doLogin(formData.email, formData.password);
  };

  const demoAccounts = [
    { role: "Admin", email: "admin@gmail.com", color: "blue" },
    { role: "Purchase Manager", email: "manager@gmail.com", color: "purple" },
    { role: "Warehouse Staff", email: "warehouse@gmail.com", color: "green" },
  ];

  const colorMap = {
    blue: "bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700",
    purple:
      "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700",
    green: "bg-green-50 hover:bg-green-100 border-green-200 text-green-700",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-sm px-7 py-8">
        {/* Header */}
        <div className="flex justify-center mb-4">
          <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 text-center">
          Welcome back
        </h2>
        <p className="text-xs text-gray-500 text-center mt-1 mb-5">
          Sign in to manage your inventory
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs text-gray-400">quick demo login</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Demo buttons */}
        <div className="space-y-2">
          {demoAccounts.map(({ role, email, color }) => (
            <button
              key={role}
              onClick={() => doLogin(email, "123456")}
              disabled={loading}
              className={`w-full flex items-center justify-between px-3 py-2.5 border rounded-lg transition disabled:opacity-60 ${colorMap[color]}`}
            >
              <div className="text-left">
                <p className="text-xs font-semibold">{role}</p>
                <p className="text-xs text-gray-500 font-mono">
                  {email} · 123456
                </p>
              </div>
              <span className="text-sm font-bold">→</span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-5">
          React.js · Spring Boot · MySQL · JWT
        </p>
      </div>
    </div>
  );
}

export default Login;
