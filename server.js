const express = require("express");
const cors = require("cors");
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const WATSONX_API_KEY = process.env.REACT_APP_WATSONX_API_KEY;
const WATSONX_PROJECT_ID = process.env.REACT_APP_WATSONX_PROJECT_ID;
const WATSONX_URL = process.env.REACT_APP_WATSONX_URL || "https://us-south.ml.cloud.ibm.com";

// Step 1: Get IBM IAM token
async function getIBMToken() {
  const response = await fetch("https://iam.cloud.ibm.com/identity/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${WATSONX_API_KEY}`,
  });
  const data = await response.json();
  if (!data.access_token) throw new Error("IBM token fetch failed: " + JSON.stringify(data));
  return data.access_token;
}

// Step 2: Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const token = await getIBMToken();

    const payload = {
      model_id: "ibm/granite-3-8b-instruct",
      project_id: WATSONX_PROJECT_ID,
      messages: messages,
      parameters: {
        max_new_tokens: 600,
        temperature: 0.7,
        top_p: 0.9,
        repetition_penalty: 1.1,
      },
    };

    const response = await fetch(
      `${WATSONX_URL}/ml/v1/text/chat?version=2024-05-31`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: JSON.stringify(data) });
    }

    res.json({ reply: data.choices?.[0]?.message?.content || "No response from model." });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("✅ Backend server running on http://localhost:5000"));