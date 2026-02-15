// Simulated claim data from chat answers (can be expanded)
const scoreCircle = document.getElementById("scoreCircle");
const scoreText = document.getElementById("scoreText");
const tipsList = document.getElementById("tipsList");

// Sample scoring logic
let readinessScore = 0;
let tips = [];

// Example conditions (simulate AI analysis)
const claimData = {
  insuranceType: "Motor",
  hasDocuments: false,
  detailedDescription: true,
  imagesUploaded: true
};

// Calculate score
if (claimData.hasDocuments) {
  readinessScore += 40;
} else {
  tips.push("Upload all required documents (e.g., police report).");
}

if (claimData.detailedDescription) readinessScore += 30;
else tips.push("Provide a detailed description of the incident.");

if (claimData.imagesUploaded) readinessScore += 30;
else tips.push("Upload clear images of the incident or damage.");

// Update UI
scoreCircle.textContent = readinessScore + "%";

if (readinessScore >= 80) {
  scoreText.textContent = "✅ Your claim is ready for processing!";
} else if (readinessScore >= 50) {
  scoreText.textContent = "⚠️ Your claim is partially ready. Follow tips to improve.";
} else {
  scoreText.textContent = "❌ Your claim is not ready. Please follow the tips.";
}

// Add tips dynamically
tips.forEach(tip => {
  const li = document.createElement("li");
  li.textContent = tip;
  tipsList.appendChild(li);
});
