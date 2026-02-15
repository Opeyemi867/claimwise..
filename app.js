document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("claimForm");

  // -------------------------------
  // CLAIM FORM PAGE
  // -------------------------------
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Show loader overlay
      const loader = document.createElement("div");
      loader.id = "aiLoader";
      loader.style = `
        position: fixed;
        top:0; left:0; width:100%; height:100%;
        background: rgba(0,0,0,0.6);
        color:#fff;
        display:flex; justify-content:center; align-items:center;
        font-size:1.5em; z-index:9999;
        text-align:center;
      `;
      loader.innerHTML = "Analyzing your claim with AI...<br>Checking policy and documents...";
      document.body.appendChild(loader);

      const claimData = {
        policyStatus: document.getElementById("policyStatus").value,
        incidentType: document.getElementById("incidentType").value,
        provider: document.getElementById("provider").value,
        incidentDate: document.getElementById("incidentDate").value,
        location: document.getElementById("location").value
      };

      const photoFile = document.getElementById("damagePhoto").files[0];
      if (!photoFile) {
        alert("Please upload a damage photo.");
        loader.remove();
        return;
      }

      // Simulate AI evaluation delay
      setTimeout(() => {
        const result = fakeAIProbability(claimData);
        localStorage.setItem("claimResult", JSON.stringify(result));
        loader.remove();
        window.location.href = "result.html";
      }, 2500); // 2.5 seconds to feel realistic
    });
  }

  // -------------------------------
  // RESULT PAGE
  // -------------------------------
  const resultCard = document.getElementById("resultCard");
  if (resultCard) {
    const result = JSON.parse(localStorage.getItem("claimResult"));
    if (!result) {
      document.getElementById("statusText").innerText = "No result found.";
      return;
    }

    document.getElementById("statusText").innerText = `${result.status} (${result.probability}%)`;
    document.getElementById("reasonText").innerText = result.reason;

    const nextStepsList = document.getElementById("nextSteps");
    nextStepsList.innerHTML = "";
    if (result.nextSteps && result.nextSteps.length > 0) {
      result.nextSteps.forEach(step => {
        const li = document.createElement("li");
        li.innerText = step;
        nextStepsList.appendChild(li);
      });
    }
  }

});

// -------------------------------
// FAKE AI PROBABILITY FUNCTION
// -------------------------------
function fakeAIProbability(claimData) {
  let status, reason, nextSteps, probability;

  // Policy expired → automatic low probability
  if (claimData.policyStatus === "expired") {
    probability = Math.floor(Math.random() * 30) + 10; // 10% - 40%
    status = "Not Eligible";
    reason = "Policy expired. Low chance of acceptance.";
    nextSteps = [
      "Renew your insurance policy",
      "Submit only incidents during active coverage"
    ];
  } else {
    // Active policy → random realistic evaluation based on incident type
    let baseChance = 70; // start with 70%
    if (claimData.incidentType === "fire") baseChance -= 15;
    if (claimData.incidentType === "theft") baseChance -= 10;
    if (claimData.incidentType === "accident") baseChance += 5;

    probability = Math.min(100, Math.max(0, baseChance + Math.floor(Math.random() * 21 - 10))); 
    // adds random -10 to +10%

    if (probability >= 80) {
      status = "Accepted";
      reason = "Claim highly likely to be accepted.";
      nextSteps = [
        "Submit all documents to provider",
        "Keep copies for your records"
      ];
    } else if (probability >= 50) {
      status = "High Rejection Risk";
      reason = "Some documents or details might not meet requirements.";
      nextSteps = [
        "Check your documents carefully",
        "Provide supporting evidence if needed",
        "Reassess before submission"
      ];
    } else {
      status = "Not Eligible";
      reason = "Low chance of acceptance based on submitted info.";
      nextSteps = [
        "Review policy coverage",
        "Submit only complete and valid claims"
      ];
    }
  }

  return { status, reason, nextSteps, probability };
}