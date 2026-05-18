// =============================================
// pages/DashboardPage.jsx
// Analytics Dashboard with stats
// =============================================

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { LoadingSpinner, StatCard, Alert, ScoreBadge } from "../components/UI.jsx";

const DashboardPage = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.get("/employees?limit=100");
      setEmployees(response.data.data.employees);
    } catch (err) {
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Compute stats
  const totalEmployees = employees.length;
  const avgScore =
    totalEmployees > 0
      ? Math.round(employees.reduce((sum, e) => sum + e.performanceScore, 0) / totalEmployees)
      : 0;
  const topPerformers = employees.filter((e) => e.performanceScore >= 85).length;
  const needsImprovement = employees.filter((e) => e.performanceScore < 50).length;

  // Department distribution
  const deptCounts = employees.reduce((acc, e) => {
    acc[e.department] = (acc[e.department] || 0) + 1;
    return acc;
  }, {});

  // Top 5 employees by score
  const topEmployees = [...employees]
    .sort((a, b) => b.performanceScore - a.performanceScore)
    .slice(0, 5);

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          👋 Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-500 mt-1">Here's your workforce analytics overview</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError("")} />}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Employees"
          value={totalEmployees}
          subtitle="In the system"
          icon="👥"
          color="blue"
        />
        <StatCard
          title="Average Score"
          value={`${avgScore}/100`}
          subtitle="Team performance"
          icon="📈"
          color="green"
        />
        <StatCard
          title="Top Performers"
          value={topPerformers}
          subtitle="Score ≥ 85"
          icon="🌟"
          color="purple"
        />
        <StatCard
          title="Needs Improvement"
          value={needsImprovement}
          subtitle="Score < 50"
          icon="⚠️"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 text-lg">🏆 Top Performers</h2>
            <Link to="/employees" className="text-blue-600 text-sm hover:underline">
              View all
            </Link>
          </div>
          {topEmployees.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No employees yet. Add some!</p>
          ) : (
            <div className="space-y-3">
              {topEmployees.map((emp, i) => (
                <div key={emp._id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm truncate">{emp.name}</p>
                    <p className="text-gray-400 text-xs">{emp.department}</p>
                  </div>
                  <ScoreBadge score={emp.performanceScore} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Department Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">🏢 Department Breakdown</h2>
          {Object.keys(deptCounts).length === 0 ? (
            <p className="text-gray-400 text-center py-8">No data yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(deptCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([dept, count]) => (
                  <div key={dept}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{dept}</span>
                      <span className="text-gray-500">{count} employees</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(count / totalEmployees) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-bold text-gray-800 text-lg mb-4">⚡ Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            to="/employees/add"
            className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all"
          >
            <span className="text-2xl">➕</span>
            <div>
              <p className="font-semibold text-blue-800 text-sm">Add Employee</p>
              <p className="text-blue-600 text-xs">Register new team member</p>
            </div>
          </Link>
          <Link
            to="/employees"
            className="flex items-center gap-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-all"
          >
            <span className="text-2xl">👥</span>
            <div>
              <p className="font-semibold text-green-800 text-sm">View Employees</p>
              <p className="text-green-600 text-xs">Browse & manage staff</p>
            </div>
          </Link>
          <Link
            to="/ai-recommendations"
            className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-all"
          >
            <span className="text-2xl">🤖</span>
            <div>
              <p className="font-semibold text-purple-800 text-sm">AI Insights</p>
              <p className="text-purple-600 text-xs">Generate recommendations</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
