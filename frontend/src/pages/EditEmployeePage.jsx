// =============================================
// pages/EditEmployeePage.jsx
// Edit existing employee details
// =============================================

import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../utils/api.js";
import { Alert, Button, LoadingSpinner } from "../components/UI.jsx";

const DEPARTMENTS = [
  "Engineering", "Marketing", "Sales", "HR", "Finance",
  "Operations", "Design", "Product", "Legal", "Customer Support",
];

const EditEmployeePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [skillInput, setSkillInput] = useState("");

  const [formData, setFormData] = useState({
    name: "", email: "", department: "", skills: [],
    performanceScore: "", yearsOfExperience: "", position: "",
  });

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get(`/employees/${id}`);
        const emp = response.data.data.employee;
        setFormData({
          name: emp.name,
          email: emp.email,
          department: emp.department,
          skills: emp.skills,
          performanceScore: emp.performanceScore,
          yearsOfExperience: emp.yearsOfExperience,
          position: emp.position || "",
        });
      } catch (err) {
        setError("Failed to load employee data");
      } finally {
        setFetching(false);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !formData.skills.includes(trimmed)) {
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.skills.length === 0) {
      setError("Please add at least one skill");
      return;
    }
    setLoading(true);
    try {
      await api.put(`/employees/${id}`, {
        ...formData,
        performanceScore: Number(formData.performanceScore),
        yearsOfExperience: Number(formData.yearsOfExperience),
      });
      setSuccess("Employee updated successfully! Redirecting...");
      setTimeout(() => navigate("/employees"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update employee");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <LoadingSpinner message="Loading employee..." />;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/employees" className="text-gray-400 hover:text-gray-600">← Back</Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">✏️ Edit Employee</h1>
          <p className="text-gray-500 text-sm">Update employee information</p>
        </div>
      </div>

      {error && <div className="mb-4"><Alert type="error" message={error} onClose={() => setError("")} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} /></div>}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
              <select name="department" value={formData.department} onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
              <input type="text" name="position" value={formData.position} onChange={handleChange}
                placeholder="e.g. Senior Developer"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Performance Score (0–100) *</label>
              <input type="number" name="performanceScore" value={formData.performanceScore} onChange={handleChange}
                min="0" max="100"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience *</label>
              <input type="number" name="yearsOfExperience" value={formData.yearsOfExperience} onChange={handleChange}
                min="0" max="50"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skills *</label>
            <div className="flex gap-2 mb-2">
              <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addSkill(); } }}
                placeholder="Type a skill and press Enter..."
                className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <Button type="button" onClick={addSkill} variant="outline">Add</Button>
            </div>
            {formData.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                {formData.skills.map((skill) => (
                  <span key={skill} className="flex items-center gap-1.5 bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500 font-bold">×</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading} className="flex-1 justify-center py-2.5">
              {loading ? "Saving..." : "💾 Update Employee"}
            </Button>
            <Link to="/employees">
              <Button type="button" variant="secondary" className="py-2.5">Cancel</Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployeePage;
