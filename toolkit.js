// JS-TS Toolkit | Malaika Shehzadi | University of Gujrat
// ============================================================
//  JS-TS Toolkit — toolkit.js
//  Modern JavaScript Utility Functions
//  Author: Malaika Shehzadi | University of Gujrat
// ============================================================

// ─────────────────────────────────────────────────────────────
// 1. DEEP CLONE AN OBJECT
//    Uses recursion + spread operator to clone nested objects
// ─────────────────────────────────────────────────────────────
function deepClone(obj) {
  // Handle null, undefined, and primitive types
  if (obj === null || typeof obj !== "object") return obj;

  // Handle Arrays
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  // Handle Objects — use rest/spread + recursion
  const cloned = {};
  for (const [key, value] of Object.entries(obj)) {
    cloned[key] = deepClone(value);
  }
  return { ...cloned };
}

// Example Usage
const original = {
  name: "Malaika",
  scores: [95, 88, 72],
  address: { city: "Mandi Bahauddin", country: "Pakistan" },
};
const cloned = deepClone(original);
cloned.address.city = "Gujrat"; // Changing clone does NOT affect original
console.log("=== Deep Clone ===");
console.log("Original city:", original.address.city); // Mandi Bahauddin
console.log("Cloned city  :", cloned.address.city);   // Gujrat


// ─────────────────────────────────────────────────────────────
// 2. DEBOUNCE FUNCTION
//    Uses closures to delay repeated function calls
//    Only fires after the user stops calling for `delay` ms
// ─────────────────────────────────────────────────────────────
function debounce(func, delay = 300) {
  // Closure: `timer` is remembered between calls
  let timer;

  return function (...args) {          // rest operator collects all args
    clearTimeout(timer);               // cancel previous pending call
    timer = setTimeout(() => {
      func.apply(this, args);          // spread args back into the function
    }, delay);
  };
}

// Example Usage
const handleSearch = debounce((query) => {
  console.log(`\n=== Debounce ===`);
  console.log(`Searching for: "${query}"`);
}, 500);

handleSearch("M");
handleSearch("Ma");
handleSearch("Malaika"); // Only this fires after 500ms


// ─────────────────────────────────────────────────────────────
// 3. FETCH WRAPPER WITH ERROR HANDLING
//    Uses async/await + optional chaining + nullish coalescing
// ─────────────────────────────────────────────────────────────
async function fetchData(url, options = {}) {
  try {
    // Destructuring options with defaults
    const {
      method = "GET",
      headers = { "Content-Type": "application/json" },
      body = null,
    } = options;

    const response = await fetch(url, { method, headers, body });

    // Check if response was successful
    if (!response.ok) {
      // Optional chaining: safely access nested error message
      const errorData = await response.json().catch(() => null);
      const message = errorData?.message ?? "Unknown error occurred";
      throw new Error(`HTTP ${response.status}: ${message}`);
    }

    const data = await response.json();

    // Nullish coalescing: use fallback if data is null/undefined
    return data ?? {};

  } catch (error) {
    // Return structured error instead of crashing
    console.error("Fetch Error:", error?.message ?? "Network failure");
    return { error: true, message: error?.message ?? "Failed to fetch" };
  }
}

// Example Usage
console.log("\n=== Fetch Wrapper ===");
(async () => {
  const user = await fetchData("https://jsonplaceholder.typicode.com/users/1");
  // Optional chaining to safely access nested property
  console.log("User name:", user?.name ?? "No name found");
  console.log("City     :", user?.address?.city ?? "No city found");
})();


// ─────────────────────────────────────────────────────────────
// 4. ARRAY GROUP-BY FUNCTION
//    Groups array items by a key returned from a callback
//    Uses destructuring + spread + closures
// ─────────────────────────────────────────────────────────────
function groupBy(array, keyFn) {
  return array.reduce((result, item) => {
    // Get the group key for this item
    const key = keyFn(item);

    // Nullish coalescing: if group doesn't exist, create empty array
    result[key] = result[key] ?? [];

    // Spread: add item to existing group array
    result[key] = [...result[key], item];

    return result;
  }, {});
}

// Example Usage
const students = [
  { name: "Malaika", grade: "A", city: "Mandi Bahauddin" },
  { name: "Sara",    grade: "B", city: "Gujrat"          },
  { name: "Ahmed",   grade: "A", city: "Lahore"          },
  { name: "Bilal",   grade: "C", city: "Gujrat"          },
  { name: "Hina",    grade: "B", city: "Mandi Bahauddin" },
];

console.log("\n=== Group By ===");

// Group by grade
const byGrade = groupBy(students, ({ grade }) => grade); // destructuring in callback
console.log("Grouped by Grade:", JSON.stringify(byGrade, null, 2));

// Group by city
const byCity = groupBy(students, (s) => s.city);
console.log("Grouped by City:", JSON.stringify(byCity, null, 2));


// ─────────────────────────────────────────────────────────────
// EXPORT all utilities for use in other files / TypeScript
// ─────────────────────────────────────────────────────────────
if (typeof module !== "undefined") {
  module.exports = { deepClone, debounce, fetchData, groupBy };
}
