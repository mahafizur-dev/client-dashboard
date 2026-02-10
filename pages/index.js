import React, { useState } from "react";
import axios from "axios";

// Standard HTML/Tailwind version - No external UI library needed
const ClientOnboarding = () => {
  // Form State
  const [formData, setFormData] = useState({
    client_name: "",
    fb_page_id: "",
    fb_access_token: "",
    system_prompt: "You are a helpful assistant...",
    business_info: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: "" });

    try {
   
      const N8N_WEBHOOK_URL = "http://localhost:5678/webhook/onboard-client";

      const response = await axios.post(N8N_WEBHOOK_URL, formData, {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "my-secret-admin-key", 
        },
      });

      if (response.status === 200) {
        setStatus({ loading: false, success: true, error: "" });
        // Optional: Reset form
        // setFormData({ ... });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        loading: false,
        success: false,
        error: "Failed to onboard client. Please check connection.",
      });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            New Client Onboarding
          </h2>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Client Name */}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Business Name
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                name="client_name"
                placeholder="e.g. Gym Pro BD"
                value={formData.client_name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Page ID */}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Facebook Page ID
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                name="fb_page_id"
                placeholder="100234858"
                value={formData.fb_page_id}
                onChange={handleChange}
                required
              />
            </div>

            {/* Access Token */}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Long-Lived Access Token
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                type="password"
                name="fb_access_token"
                placeholder="EAAKv..."
                value={formData.fb_access_token}
                onChange={handleChange}
                required
              />
            </div>

            {/* AI Prompt */}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                AI Persona (System Prompt)
              </label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                name="system_prompt"
                placeholder="You are a helpful assistant..."
                value={formData.system_prompt}
                onChange={handleChange}
                rows={3}
              />
            </div>

            {/* Business Info */}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Business Knowledge Base
              </label>
              <textarea
                className="flex min-h-[120px] w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                name="business_info"
                placeholder="Opening hours, Pricing list, Services..."
                value={formData.business_info}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>

            {/* Status Messages */}
            {status.error && (
              <div className="p-4 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm">
                {status.error}
              </div>
            )}

            {status.success && (
              <div className="p-4 rounded-md bg-green-50 border border-green-200 text-green-700 text-sm">
                Success! Workflow cloned and Client activated.
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
              disabled={status.loading}
            >
              {status.loading ? "Provisioning..." : "Activate Client System"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClientOnboarding;
