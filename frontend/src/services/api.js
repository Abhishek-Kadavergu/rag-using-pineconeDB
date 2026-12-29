const API_BASE_URL = "http://127.0.0.1:8000";

export async function sendMessage(query) {
  const response = await fetch(
    `${API_BASE_URL}/chat?query=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to get response from server");
  }

  return response.json();
}

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/ingest`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Document upload failed");
  }

  return data;
}