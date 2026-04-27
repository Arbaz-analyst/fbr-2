// ===============================
// NAVBAR (Mobile Toggle)
// ===============================
const hamburger = document.getElementById("hamburger");
const navMobile = document.getElementById("navMobile");

hamburger.addEventListener("click", () => {
  navMobile.classList.toggle("active");
});

// ===============================
// TOAST NOTIFICATIONS
// ===============================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ===============================
// COPY TO CLIPBOARD
// ===============================
function copyCode(id) {
  const text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text);
  showToast("Copied to clipboard!");
}

// ===============================
// ENV SWITCH (Sandbox/Prod Tabs)
// ===============================
function switchEnv(method, env) {
  document
    .querySelectorAll(`[data-method="${method}"]`)
    .forEach(el => el.classList.add("hidden"));

  document.getElementById(`${method}-${env}-code`).classList.remove("hidden");
}

// ===============================
// TABS SYSTEM
// ===============================
document.querySelectorAll(".tabs").forEach(group => {
  const tabs = group.querySelectorAll(".tab");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const parent = tab.closest(".endpoint-card");

      parent.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const name = tab.dataset.tab;

      parent.querySelectorAll(".tab-content").forEach(content => {
        content.classList.add("hidden");
      });

      parent.querySelector(`[data-tab-content="post-${name}"]`)?.classList.remove("hidden");
    });
  });
});

// ===============================
// SANDBOX URL UPDATE
// ===============================
function updateSandboxUrl() {
  const method = document.getElementById("apiMethod").value;
  const env = document.querySelector('input[name="env"]:checked').value;

  let url = "https://gw.fbr.gov.pk/di_data/v1/di/";

  if (method === "postinvoicedata") {
    url += env === "sandbox" ? "postinvoicedata_sb" : "postinvoicedata";
  } else {
    url += env === "sandbox" ? "validateinvoicedata_sb" : "validateinvoicedata";
  }

  document.getElementById("sandboxUrlText").innerText = url;
}

document.querySelectorAll('input[name="env"]').forEach(radio => {
  radio.addEventListener("change", updateSandboxUrl);
});

// ===============================
// ADD ITEM
// ===============================
let itemCount = 0;

function addItem() {
  itemCount++;

  const container = document.getElementById("itemsContainer");

  const itemHTML = `
    <div class="item-block">
      <div class="item-block-header">
        <span class="item-title">Item ${itemCount}</span>
        <button type="button" class="remove-item-btn" onclick="removeItem(this)">Remove</button>
      </div>
      <div class="item-grid">
        <div class="form-group"><label>HS Code</label><input placeholder="0101.2100" class="form-input hsCode"></div>
        <div class="form-group"><label>Description</label><input placeholder="product Description" class="form-input desc"></div>
        <div class="form-group"><label>Rate</label><input placeholder="18%" class="form-input rate"></div>
        <div class="form-group"><label>UOM</label><input placeholder="Numbers, pieces, units" class="form-input uom"></div>
        <div class="form-group"><label>Quantity</label><input type="number" step="0.0001" placeholder="1.0000" class="form-input qty"></div>
        <div class="form-group"><label>Total Values</label><input type="number" step="0.01" placeholder="0.00" class="form-input totalValues"></div>
        <div class="form-group"><label>Value Excluding ST</label><input type="number" step="0.01" placeholder="1000.00" class="form-input valueSalesExcludingST"></div>
        <div class="form-group"><label>Retail Price</label><input type="number" step="0.01" placeholder="0.00" class="form-input fixedNotifiedValueOrRetailPrice"></div>
        <div class="form-group"><label>Sales Tax</label><input type="number" step="0.01" placeholder="180.00" class="form-input salesTaxApplicable"></div>
        <div class="form-group"><label>Withheld Tax</label><input type="number" step="0.01" placeholder="0.00" class="form-input salesTaxWithheldAtSource"></div>
        <div class="form-group"><label>Extra Tax</label><input type="number" step="0.01" placeholder="0.00" class="form-input extraTax"></div>
        <div class="form-group"><label>Further Tax</label><input type="number" step="0.01" placeholder="120.00" class="form-input furtherTax"></div>
        <div class="form-group"><label>SRO Schedule No</label><input placeholder="SRO123" class="form-input sroScheduleNo"></div>
        <div class="form-group"><label>FED Payable</label><input type="number" step="0.01" placeholder="0.00" class="form-input fedPayable"></div>
        <div class="form-group"><label>Discount</label><input type="number" step="0.01" placeholder="0.00" class="form-input discount"></div>
        <div class="form-group"><label>Sale Type</label><select class="form-input saleType"><option>Goods at standard rate (default)</option><option>Goods at Reduced Rate</option><option>Exempt Goods</option><option>Zero rated sale</option><option>3rd Schedule Goods</option><option>Telecommunication services</option></select></div>
        <div class="form-group"><label>SRO Item Serial No</label><input placeholder="" class="form-input sroItemSerialNo"></div>
      </div>
    </div>
  `;

  container.insertAdjacentHTML("beforeend", itemHTML);
}

function removeItem(button) {
  button.closest('.item-block')?.remove();
}

// ===============================
// GENERATE PAYLOAD
// ===============================
function generatePayload() {
  const payload = {
    invoiceType: document.getElementById("f_invoiceType").value,
    invoiceDate: document.getElementById("f_invoiceDate").value,
    sellerNTNCNIC: document.getElementById("f_sellerNTNCNIC").value,
    sellerBusinessName: document.getElementById("f_sellerBusinessName").value,
    sellerProvince: document.getElementById("f_sellerProvince").value,
    sellerAddress: document.getElementById("f_sellerAddress").value,
    buyerNTNCNIC: document.getElementById("f_buyerNTNCNIC").value,
    buyerBusinessName: document.getElementById("f_buyerBusinessName").value,
    buyerProvince: document.getElementById("f_buyerProvince").value,
    buyerAddress: document.getElementById("f_buyerAddress").value,
    buyerRegistrationType: document.getElementById("f_buyerRegistrationType").value,
    invoiceRefNo: document.getElementById("f_invoiceRefNo").value,
    scenarioId: document.getElementById("f_scenarioId").value,
    items: []
  };

  document.querySelectorAll(".item-block").forEach(item => {
    const valueSalesExcludingST = parseFloat(item.querySelector(".valueSalesExcludingST").value || 0);
    const salesTaxApplicable = parseFloat(item.querySelector(".salesTaxApplicable").value || 0);
    const extraTax = parseFloat(item.querySelector(".extraTax").value || 0);
    const furtherTax = parseFloat(item.querySelector(".furtherTax").value || 0);
    const fedPayable = parseFloat(item.querySelector(".fedPayable").value || 0);
    const discount = parseFloat(item.querySelector(".discount").value || 0);
    let totalValues = parseFloat(item.querySelector(".totalValues").value || 0);

    if (!totalValues) {
      totalValues = valueSalesExcludingST + salesTaxApplicable + extraTax + furtherTax + fedPayable - discount;
    }

    payload.items.push({
      hsCode: item.querySelector(".hsCode").value,
      productDescription: item.querySelector(".desc").value,
      rate: item.querySelector(".rate").value,
      uoM: item.querySelector(".uom").value,
      quantity: parseFloat(item.querySelector(".qty").value || 0),
      totalValues: totalValues,
      valueSalesExcludingST: valueSalesExcludingST,
      fixedNotifiedValueOrRetailPrice: parseFloat(item.querySelector(".fixedNotifiedValueOrRetailPrice").value || 0),
      salesTaxApplicable: salesTaxApplicable,
      salesTaxWithheldAtSource: parseFloat(item.querySelector(".salesTaxWithheldAtSource").value || 0),
      extraTax: extraTax,
      furtherTax: furtherTax,
      sroScheduleNo: item.querySelector(".sroScheduleNo").value,
      fedPayable: fedPayable,
      discount: discount,
      saleType: item.querySelector(".saleType").value,
      sroItemSerialNo: item.querySelector(".sroItemSerialNo").value
    });
  });

  document.getElementById("generatedPayload").innerText =
    JSON.stringify(payload, null, 2);

  generateCurl(payload);
}

// ===============================
// GENERATE CURL
// ===============================
function generateCurl(payload) {
  const token = document.getElementById("bearerToken").value;
  const url = document.getElementById("sandboxUrlText").innerText;

  const curl = `curl -X POST "${url}" \\
  -H "Authorization: Bearer ${token || 'YOUR_FBR_API_TOKEN'}" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(payload)}'`;

  document.getElementById("curlCommand").innerText = curl;
}

// ===============================
// SEND REQUEST
// ===============================
async function sendRequest() {
  // Check if user is logged in
  if (!currentUser) {
    showLoginModal();
    showToast("Please login to use the sandbox");
    return;
  }

  const token = document.getElementById("bearerToken").value;
  const apiMethod = document.getElementById("apiMethod").value;
  const payloadText = document.getElementById("generatedPayload").innerText;
  const notificationEmail = document.getElementById("notificationEmail").value.trim();

  if (payloadText.trim() === "{}" || payloadText.includes("// Fill the form")) {
    alert("Please generate a payload first");
    return;
  }

  let payload;
  try {
    payload = JSON.parse(payloadText);
  } catch (e) {
    alert("Invalid JSON payload");
    return;
  }

  document.getElementById("apiResponse").innerText = "Sending request via proxy...";

  try {
    const proxyUrl = window.location.hostname === 'localhost' && window.location.port === '8000'
      ? 'http://localhost:3001/api/fbr-proxy'
      : '/api/fbr-proxy';

    const headers = {
      "Content-Type": "application/json"
    };

    // Add session token if user is logged in
    if (currentUser && currentUser.sessionToken) {
      headers["Authorization"] = `Bearer ${currentUser.sessionToken}`;
    }

    const proxyResponse = await fetch(proxyUrl, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        apiMethod: apiMethod,
        token: token || null,
        payload: payload,
        notificationEmail: notificationEmail || null
      })
    });

    const proxyData = await proxyResponse.json();

    if (proxyResponse.ok) {
      let formattedResponse;
      try {
        const jsonResponse = JSON.parse(proxyData.data);
        formattedResponse = `Environment: ${proxyData.environment}\nTarget URL: ${proxyData.targetUrl}\nStatus: ${proxyData.status} ${proxyData.statusText}\n\n${JSON.stringify(jsonResponse, null, 2)}`;
      } catch {
        formattedResponse = `Environment: ${proxyData.environment}\nTarget URL: ${proxyData.targetUrl}\nStatus: ${proxyData.status} ${proxyData.statusText}\n\n${proxyData.data}`;
      }

      if (proxyData.emailStatus) {
        formattedResponse += `\n\nEmail: ${proxyData.emailStatus}`;
      }

      document.getElementById("apiResponse").innerText = formattedResponse;
      
      // Refresh invoice history after successful submission
      if (apiMethod === 'postinvoicedata' && proxyData.status === 200) {
        setTimeout(() => {
          loadInvoiceHistory();
          loadRecentActivity();
        }, 1000);
      }
    } else {
      const details = Array.isArray(proxyData.details) ? `\n\n${proxyData.details.join('\n')}` : '';
      document.getElementById("apiResponse").innerText = `Proxy Error: ${proxyData.error}${details}\n\nMake sure the proxy server is running:\nnpm install && npm start`;
    }
  } catch (error) {
    document.getElementById("apiResponse").innerText = `Error: ${error.message}\n\nMake sure the proxy server is running on port 3001:\n1. npm install\n2. npm start\n\nOr use the generated cURL command in terminal.`;
  }
}

// ===============================
// CLEAR RESPONSE
// ===============================
function clearResponse() {
  document.getElementById("apiResponse").innerText = `{
  // Click "Send Request" to test the API
  // Note: Due to CORS policy, this may fail in browser
  // Use the generated cURL command in terminal instead
}`;
}

// ===============================
// CLEAR FORM
// ===============================
function clearForm() {
  document.querySelectorAll(".form-input").forEach(input => {
    input.value = "";
  });

  document.getElementById("itemsContainer").innerHTML = "";
  document.getElementById("generatedPayload").innerText = "{}";
  document.getElementById("notificationEmail").value = "";
  document.getElementById("f_buyerAddress").value = "";
}

// ===============================
// SCENARIOS DATA
// ===============================
const scenarios = [
  { id: "SN001", type: "goods", name: "Goods at standard rate to registered buyers" },
  { id: "SN002", type: "goods", name: "Goods at standard rate to unregistered buyers" },
  { id: "SN003", type: "goods", name: "Sale of Steel (Melted and Re-Rolled)" },
  { id: "SN004", type: "goods", name: "Sale by Ship Breakers" },
  { id: "SN005", type: "goods", name: "Reduced rate sale" },
  { id: "SN006", type: "goods", name: "Exempt goods sale" },
  { id: "SN007", type: "goods", name: "Zero rated sale" },
  { id: "SN008", type: "goods", name: "Sale of 3rd schedule goods" },
  { id: "SN009", type: "goods", name: "Cotton Spinners purchase from Cotton Ginners" },
  { id: "SN010", type: "services", name: "Telecom services rendered or provided" },
  { id: "SN011", type: "goods", name: "Toll Manufacturing sale by Steel sector" },
  { id: "SN012", type: "goods", name: "Sale of Petroleum products" },
  { id: "SN013", type: "goods", name: "Electricity Supply to Retailers" },
  { id: "SN014", type: "goods", name: "Sale of Gas to CNG stations" },
  { id: "SN015", type: "goods", name: "Sale of mobile phones" },
  { id: "SN016", type: "goods", name: "Processing / Conversion of Goods" },
  { id: "SN017", type: "goods", name: "Sale of Goods where FED is charged in ST mode" },
  { id: "SN018", type: "services", name: "Services rendered or provided where FED is charged in ST mode" },
  { id: "SN019", type: "services", name: "Services rendered or provided" },
  { id: "SN020", type: "goods", name: "Sale of Electric Vehicles" },
  { id: "SN021", type: "goods", name: "Sale of Cement / Concrete Block" },
  { id: "SN022", type: "goods", name: "Sale of Potassium Chlorate" },
  { id: "SN023", type: "goods", name: "Sale of CNG" },
  { id: "SN024", type: "goods", name: "Goods sold that are listed in SRO 297(1)/2023" },
  { id: "SN025", type: "goods", name: "Drugs sold at fixed ST rate under serial 81" },
  { id: "SN026", type: "goods", name: "Sale to End Consumer by retailers (Standard Rate)" },
  { id: "SN027", type: "goods", name: "Sale to End Consumer by retailers (3rd Schedule Goods)" },
  { id: "SN028", type: "goods", name: "Sale to End Consumer by retailers (Reduced Rate)" }
];

function loadScenarios(filter = "all") {
  const grid = document.getElementById("scenariosGrid");
  grid.innerHTML = "";

  scenarios
    .filter(s => filter === "all" || s.type === filter)
    .forEach(s => {
      grid.innerHTML += `
        <div class="scenario-card">
          <h4>${s.id}</h4>
          <p>${s.name}</p>
        </div>
      `;
    });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    loadScenarios(btn.dataset.filter);
  });
});

// ===============================
// ERROR FILTER
// ===============================
function filterErrors() {
  const value = document.getElementById("errorSearch").value.toLowerCase();

  document.querySelectorAll(".errors-table tbody tr").forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(value)
      ? ""
      : "none";
  });
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  updateSandboxUrl();
  loadScenarios();
  addItem();
  clearResponse();
});

// ===============================
// INVOICE HISTORY
// ===============================
async function loadInvoiceHistory() {
  if (!currentUser) {
    document.getElementById('invoiceHistory').innerHTML = '<p class="history-placeholder">Login to view your invoice history</p>';
    return;
  }

  try {
    const params = new URLSearchParams();
    if (currentUser.ntnCnic) {
      params.append('sellerNTNCNIC', currentUser.ntnCnic);
    }
    params.append('limit', '20');

    const response = await fetch(`/api/invoice-history?${params}`, {
      headers: {
        'Authorization': `Bearer ${currentUser.sessionToken}`
      }
    });
    const data = await response.json();

    if (response.ok) {
      displayInvoiceHistory(data.history);
    } else {
      document.getElementById('invoiceHistory').innerHTML = '<p class="history-placeholder">Error loading invoice history</p>';
    }
  } catch (error) {
    console.error('Error loading invoice history:', error);
    document.getElementById('invoiceHistory').innerHTML = '<p class="history-placeholder">Error loading invoice history</p>';
  }
}

function displayInvoiceHistory(history) {
  const container = document.getElementById('invoiceHistory');

  if (!history || history.length === 0) {
    container.innerHTML = '<p class="history-placeholder">No invoice history found</p>';
    return;
  }

  const historyHtml = history.map(invoice => {
    const date = new Date(invoice.timestamp).toLocaleString();
    const status = invoice.response && invoice.response.statuscode === '00' ? 'success' : 'error';
    const statusText = status === 'success' ? 'Success' : 'Failed';

    return `
      <div class="invoice-history-item">
        <div class="history-header">
          <div class="history-title">${invoice.invoiceType} ${invoice.invoiceNumber ? ` - ${invoice.invoiceNumber}` : ''}</div>
          <div class="history-date">${date}</div>
        </div>
        <div class="history-details">
          <div class="history-detail">
            <span class="history-label">Seller:</span>
            <span class="history-value">${invoice.sellerNTNCNIC}</span>
          </div>
          <div class="history-detail">
            <span class="history-label">Buyer:</span>
            <span class="history-value">${invoice.buyerNTNCNIC || 'N/A'}</span>
          </div>
          <div class="history-detail">
            <span class="history-label">Amount:</span>
            <span class="history-value">Rs. ${invoice.totalAmountInclST}</span>
          </div>
          <div class="history-detail">
            <span class="history-label">Date:</span>
            <span class="history-value">${invoice.invoiceDate}</span>
          </div>
        </div>
        <div class="history-status ${status}">${statusText}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = historyHtml;
}

async function loadRecentActivity() {
  if (!currentUser) {
    document.getElementById('recentActivity').innerHTML = '<p class="history-placeholder">Login to view your recent activities</p>';
    return;
  }

  try {
    const response = await fetch('/api/user-activity?limit=10', {
      headers: {
        'Authorization': `Bearer ${currentUser.sessionToken}`
      }
    });
    const data = await response.json();

    if (response.ok) {
      displayRecentActivity(data.activity);
    } else {
      document.getElementById('recentActivity').innerHTML = '<p class="history-placeholder">Error loading recent activities</p>';
    }
  } catch (error) {
    console.error('Error loading recent activities:', error);
    document.getElementById('recentActivity').innerHTML = '<p class="history-placeholder">Error loading recent activities</p>';
  }
}

function displayRecentActivity(activity) {
  const container = document.getElementById('recentActivity');

  if (!activity || activity.length === 0) {
    container.innerHTML = '<p class="history-placeholder">No recent activity found</p>';
    return;
  }

  const activityHtml = activity.map((entry) => {
    const date = new Date(entry.timestamp).toLocaleString();
    const ok = entry.statusCode >= 200 && entry.statusCode < 300;
    const title = entry.endpoint && entry.endpoint.includes('postinvoicedata')
      ? 'Invoice submitted'
      : entry.endpoint && entry.endpoint.includes('validateinvoicedata')
        ? 'Invoice validated'
        : 'FBR request';

    return `
      <div class="invoice-history-item">
        <div class="history-header">
          <div class="history-title">${title}</div>
          <div class="history-date">${date}</div>
        </div>
        <div class="history-details">
          <div class="history-detail">
            <span class="history-label">Endpoint:</span>
            <span class="history-value">${entry.endpoint}</span>
          </div>
          <div class="history-detail">
            <span class="history-label">Status:</span>
            <span class="history-value">${entry.statusCode || 'N/A'}</span>
          </div>
          <div class="history-detail">
            <span class="history-label">Time:</span>
            <span class="history-value">${entry.responseTime ? `${entry.responseTime} ms` : 'N/A'}</span>
          </div>
        </div>
        <div class="history-status ${ok ? 'success' : 'error'}">${ok ? 'Success' : 'Failed'}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = activityHtml;
}
let currentUser = null;

function checkLoginStatus() {
  const user = localStorage.getItem('currentUser');
  if (user) {
    currentUser = JSON.parse(user);
    showLoggedInState();
    loadInvoiceHistory();
    loadRecentActivity();
  } else {
    showLoggedOutState();
    loadRecentActivity();
  }
}

function showLoggedInState() {
  document.getElementById('loginBtn').classList.add('hidden');
  document.getElementById('logoutBtn').classList.remove('hidden');
  document.getElementById('mobileLogin').classList.add('hidden');
  document.getElementById('mobileLogout').classList.remove('hidden');
}

function showLoggedOutState() {
  document.getElementById('loginBtn').classList.remove('hidden');
  document.getElementById('logoutBtn').classList.add('hidden');
  document.getElementById('mobileLogin').classList.remove('hidden');
  document.getElementById('mobileLogout').classList.add('hidden');
}

function showLoginModal() {
  document.getElementById('loginModal').style.display = 'block';
  document.getElementById('loginBearerToken').focus();
}

function closeLoginModal() {
  document.getElementById('loginModal').style.display = 'none';
  document.getElementById('loginForm').reset();
  document.getElementById('loginError').classList.add('hidden');
}

async function handleLogin(event) {
  event.preventDefault();

  const token = document.getElementById('loginBearerToken').value.trim();
  const email = document.getElementById('loginEmail').value.trim();
  const ntnCnic = document.getElementById('ntnCnic').value.trim();

  if (!email) {
    document.getElementById('loginError').textContent = 'Email is required';
    document.getElementById('loginError').classList.remove('hidden');
    return;
  }

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ token: token || null, email, ntnCnic })
    });

    const data = await response.json();

    if (response.ok) {
      currentUser = data.user;
      if (token) {
        document.getElementById('bearerToken').value = token;
      }
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      closeLoginModal();
      showLoggedInState();
      showToast('Login successful! Token validated with FBR API.');
      
      // Load invoice history for this user
      loadInvoiceHistory();
      loadRecentActivity();
    } else {
      document.getElementById('loginError').textContent = data.error || 'Login failed';
      document.getElementById('loginError').classList.remove('hidden');
    }
  } catch (error) {
    document.getElementById('loginError').textContent = 'Network error. Please try again.';
    document.getElementById('loginError').classList.remove('hidden');
  }
}

async function logout() {
  const sessionToken = currentUser?.sessionToken;

  try {
    if (sessionToken) {
      await fetch('/api/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sessionToken}`
        }
      });
    }
  } finally {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showLoggedOutState();
    loadInvoiceHistory();
    loadRecentActivity();
    showToast('Logged out successfully');
  }
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('loginModal');
  if (event.target == modal) {
    closeLoginModal();
  }
}

// Initialize login status on page load
document.addEventListener('DOMContentLoaded', checkLoginStatus);
