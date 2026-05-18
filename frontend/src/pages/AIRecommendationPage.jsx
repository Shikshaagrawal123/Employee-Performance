// =============================================
// pages/AIRecommendationPage.jsx
// AI-Powered Employee Performance Recommendations
// =============================================

import React, { useState, useEffect } from "react";
import api from "../utils/api.js";
import { LoadingSpinner, Alert, ScoreBadge, EmptyState } from "../components/UI.jsx";

const AIRecommendationPage = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingEmployees, setFetchingEmployees] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees?limit=100");
      setEmployees(response.data.data.employees);
    } catch (err) {
      setError("Failed to load employees");
    } finally {
      setFetchingEmployees(false);
    }
  };

  const handleEmployeeSelect = (emp) => {
    setSelectedEmployee(emp);
    setRecommendation(null);
    setError("");
    // Load saved recommendation if exists
    if (emp.aiRecommendation?.generatedAt) {
      setRecommendation(emp.aiRecommendation);
    }
  };

  const generateRecommendation = async () => {
    if (!selectedEmployee) return;
    setLoading(true);
    setError("");
    setRecommendation(null);
    try {
      const response = await api.post("/ai/recommend", {
        employeeId: selectedEmployee._id,
      });
      setRecommendation(response.data.data.recommendation);
      // Update the local employee with new recommendation
      setEmployees((prev) =>
        prev.map((e) =>
          e._id === selectedEmployee._id
            ? { ...e, aiRecommendation: response.data.data.recommendation }
            : e
        )
      );
    } catch (err) {
      const msg = err.response?.data?.message;
      if (err.response?.status === 402) {
        setError("OpenAI quota exceeded. Please add billing to your OpenAI account.");
      } else if (err.response?.status === 401 && msg?.includes("OpenAI")) {
        setError("Invalid OpenAI API key. Please check your backend .env file.");
      } else {
        setError(msg || "Failed to generate AI recommendation. Check your OpenAI API key.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetchingEmployees) return <LoadingSpinner message="Loading employees..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">🤖 AI Recommendations</h1>
        <p className="text-gray-500 text-sm mt-1">
          Select an employee to generate AI-powered performance insights
        </p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError("")} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Employee Selection Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <h2 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
              Select Employee
            </h2>
            {employees.length === 0 ? (
              <EmptyState icon="👥" title="No employees" description="Add employees first" />
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {employees.map((emp) => (
                  <button
                    key={emp._id}
                    onClick={() => handleEmployeeSelect(emp)}
                    className={`w-full text-left p-3 rounded-lg transition-all border ${
                      selectedEmployee?._id === emp._id
                        ? "border-blue-400 bg-blue-50"
                        : "border-transparent hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {emp.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800 text-sm truncate">{emp.name}</p>
                        <p className="text-gray-400 text-xs">{emp.department} · {emp.performanceScore}/100</p>
                      </div>
                      {emp.aiRecommendation?.generatedAt && (
                        <span className="text-green-500 text-xs ml-auto flex-shrink-0">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recommendation Panel */}
        <div className="lg:col-span-2">
          {!selectedEmployee ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-full flex items-center justify-center p-12">
              <EmptyState
                icon="🤖"
                title="Select an employee"
                description="Choose an employee from the left panel to generate AI recommendations"
              />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Employee Info Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold">
                      {selectedEmployee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{selectedEmployee.name}</h2>
                      <p className="text-gray-500 text-sm">{selectedEmployee.position} · {selectedEmployee.department}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{selectedEmployee.email}</p>
                    </div>
                  </div>
                  <ScoreBadge score={selectedEmployee.performanceScore} />
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedEmployee.performanceScore}</p>
                    <p className="text-gray-400 text-xs">Performance Score</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedEmployee.yearsOfExperience}</p>
                    <p className="text-gray-400 text-xs">Years Experience</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedEmployee.skills.length}</p>
                    <p className="text-gray-400 text-xs">Skills</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedEmployee.skills.map((skill, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateRecommendation}
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Analyzing with AI...
                  </>
                ) : (
                  <>🤖 Generate AI Recommendation</>
                )}
              </button>

              {/* Loading State */}
              {loading && (
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-center">
                  <div className="text-3xl mb-2 animate-bounce">🧠</div>
                  <p className="text-blue-700 font-medium">AI is analyzing employee data...</p>
                  <p className="text-blue-500 text-sm mt-1">This may take a few seconds</p>
                </div>
              )}

              {/* AI Recommendation Results */}
              {recommendation && !loading && (
                <div className="space-y-4 fade-in">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span>🤖</span>
                      <h3 className="font-bold text-lg">AI Analysis Complete</h3>
                    </div>
                    {recommendation.generatedAt && (
                      <p className="text-blue-200 text-xs">
                        Generated on {new Date(recommendation.generatedAt).toLocaleString()}
                      </p>
                    )}
                  </div>

                  {/* Ranking */}
                  {recommendation.ranking && (
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                      <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-2">
                        <span>🏆</span> Performance Ranking
                      </h4>
                      <p className="text-gray-700 bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2.5 text-sm">
                        {recommendation.ranking}
                      </p>
                    </div>
                  )}

                  {/* Promotion Recommendation */}
                  {recommendation.promotionRecommendation && (
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                      <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-2">
                        <span>🚀</span> Promotion Recommendation
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {recommendation.promotionRecommendation}
                      </p>
                    </div>
                  )}

                  {/* Training Suggestions */}
                  {(recommendation.trainingsuggestions?.length > 0) && (
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                      <h4 className="font-semibold text-gray-700 text-sm mb-3 flex items-center gap-2">
                        <span>📚</span> Training Suggestions
                      </h4>
                      <ul className="space-y-2">
                        {recommendation.trainingsuggestions.map((suggestion, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="text-blue-500 mt-0.5">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* AI Feedback */}
                  {recommendation.feedback && (
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                      <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-2">
                        <span>💬</span> AI Feedback
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 rounded-lg p-3">
                        {recommendation.feedback}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationPage;
