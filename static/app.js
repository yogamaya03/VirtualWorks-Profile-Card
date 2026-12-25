
// Sends data to the Flask backend
async function api(method, url, body) {
  const options = { method, headers: {} };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);

    return {
      ok: res.ok,
      status: res.status,
      data
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: { error: "Cannot reach the server. Is it running?" }
    };
  }
}

// Gets a readable error message
function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (data && data.errors) {
    return Object.values(data.errors).join(" ");
  }

  return "Something went wrong. Please try again.";
}

// HTML elements
const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bio = document.getElementById("bio");
const createButton = document.getElementById("create");

// Bio character counter
bio.addEventListener("input", () => {
  document.getElementById("bio-count").textContent =
    `${bio.value.length} / 280`;
});

// Clears previous errors
function clearErrors() {
  for (const field of fields) {
    document.getElementById(`${field}-error`).textContent = "";
  }

  message.textContent = "";
  message.className = "";
}

// Displays validation errors
function showErrors(errors) {
  for (const [field, text] of Object.entries(errors || {})) {
    const target =
      document.getElementById(`${field}-error`) || message;

    target.textContent = text;
    target.className = "error";
  }
}

// Builds the profile card using safe text rendering
function buildCard(profile) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");

  if (profile.image_url.startsWith("https://")) {
    image.src = profile.image_url;
  }

  image.alt = profile.name;

  // Shows a placeholder if the image cannot load
  image.addEventListener("error", () => {
    image.removeAttribute("src");
    image.alt = "Profile image unavailable";
  });

  const heading = document.createElement("h2");
  heading.textContent = profile.name;

  const description = document.createElement("p");
  description.textContent = profile.bio;

  card.append(image, heading, description);

  return card;
}

// Handles form submission
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  clearErrors();

  const body = Object.fromEntries(
    fields.map((field) => [
      field,
      document.getElementById(field).value
    ])
  );

  createButton.disabled = true;
  message.textContent = "Creating profile...";

  try {
    const result = await api("POST", "/profile", body);

    if (result.ok) {
      cardArea.replaceChildren(buildCard(result.data));
      message.textContent = "Profile card created successfully!";
      message.className = "success";
    } else if (result.status === 400) {
      showErrors(result.data.errors);
    } else {
      message.textContent = errorText(result.data);
      message.className = "error";
    }
  } finally {
    createButton.disabled = false;
  }
});
