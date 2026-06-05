const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
require("dotenv").config();

const API_KEY = process.env.REACT_APP_WATSONX_API_KEY;
const PROJECT_ID = process.env.REACT_APP_WATSONX_PROJECT_ID;

async function diagnose() {
  console.log("\n🔍 Checking your IBM credentials...\n");
  console.log("API Key starts with:", API_KEY ? API_KEY.substring(0, 6) + "..." : "❌ NOT FOUND");
  console.log("Project ID:", PROJECT_ID || "❌ NOT FOUND");

  // Test 1: IBM Token
  console.log("\n⏳ Step 1: Getting IBM token...");
  let token;
  try {
    const res = await fetch("https://iam.cloud.ibm.com/identity/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${API_KEY}`,
    });
    const data = await res.json();
    if (data.access_token) {
      token = data.access_token;
      console.log("✅ IBM token obtained successfully!");
    } else {
      console.log("❌ Token failed:", JSON.stringify(data));
      return;
    }
  } catch (err) {
    console.log("❌ Network error getting token:", err.message);
    return;
  }

  // Test 2: List available models
  console.log("\n⏳ Step 2: Fetching available models...");
  try {
    const res = await fetch(
      "https://us-south.ml.cloud.ibm.com/ml/v1/foundation_model_specs?version=2024-05-31&filters=function_text_chat",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await res.json();
    if (data.resources && data.resources.length > 0) {
      console.log("✅ Available chat models:\n");
      data.resources.forEach((m) => console.log("   -", m.model_id));
    } else {
      console.log("❌ No models found. Response:", JSON.stringify(data));
    }
  } catch (err) {
    console.log("❌ Error fetching models:", err.message);
    return;
  }

  // Test 3: Test actual chat call
  console.log("\n⏳ Step 3: Testing chat with your project...");
  try {
    const res = await fetch(
      "https://us-south.ml.cloud.ibm.com/ml/v1/text/chat?version=2024-05-31",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model_id: "ibm/granite-3-8b-instruct",
          project_id: PROJECT_ID,
          messages: [{ role: "user", content: "Say hello in one sentence." }],
          parameters: { max_new_tokens: 50 },
        }),
      }
    );
    const data = await res.json();
    if (data.choices) {
      console.log("✅ Chat is WORKING! Response:", data.choices[0].message.content);
    } else {
      console.log("❌ Chat failed:", JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.log("❌ Error during chat test:", err.message);
  }
}

diagnose();