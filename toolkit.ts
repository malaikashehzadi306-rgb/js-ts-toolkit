// ============================================================
//  JS-TS Toolkit — toolkit.ts
//  TypeScript Version with Interfaces, Generics & Return Types
//  Author: Malaika Shehzadi | University of Gujrat
// ============================================================


// ─────────────────────────────────────────────────────────────
// INTERFACES — Define shapes of data objects
// ─────────────────────────────────────────────────────────────

/** Represents a student record */
interface Student {
  name: string;
  grade: string;
  city: string;
}

/** Represents a grouped result object */
interface GroupedResult<T> {
  [key: string]: T[];
}

/** Options for the fetch wrapper */
interface FetchOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
  body?: string | null;
}

/** Standard API response structure */
interface ApiResponse<T> {
  data?: T;
  error?: boolean;
  message?: string;
}

/** User object returned from a typical API */
interface ApiUser {
  id: number;
  name: string;
  email: string;
  address?: {
    city?: string;
    street?: string;
    zipcode?: string;
  };
}


// ─────────────────────────────────────────────────────────────
// 1. DEEP CLONE AN OBJECT
//    Generic <T> allows it to work with any object type
//    Returns the exact same type as the input
// ─────────────────────────────────────────────────────────────
function deepClone<T>(obj: T): T {
  // Handle null and primitives
  if (obj === null || typeof obj !== "object") return obj;

  // Handle Arrays — preserve the element type
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item)) as unknown as T;
  }

  // Handle plain Objects — clone each key recursively
  const cloned: Partial<T> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone((obj as T)[key]);
    }
  }
  return { ...cloned } as T;
}

// ── TypeScript Usage Example ──
interface UserProfile {
  name: string;
  scores: number[];
  address: { city: string; country: string };
}

const original: UserProfile = {
  name: "Malaika",
  scores: [95, 88, 72],
  address: { city: "Mandi Bahauddin", country: "Pakistan" },
};

const cloned: UserProfile = deepClone<UserProfile>(original);
cloned.address.city = "Gujrat";

console.log("=== Deep Clone (TS) ===");
console.log("Original city:", original.address.city); // Mandi Bahauddin
console.log("Cloned city  :", cloned.address.city);   // Gujrat


// ─────────────────────────────────────────────────────────────
// 2. DEBOUNCE FUNCTION
//    Generic <T extends (...args: any[]) => void>
//    Accepts any function type and returns the same signature
// ─────────────────────────────────────────────────────────────
function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  delay: number = 300
): (...args: Parameters<T>) => void {
  // Closure — timer persists between calls
  let timer: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<T>): void {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

// ── TypeScript Usage Example ──
const handleSearch = debounce((query: string): void => {
  console.log(`\n=== Debounce (TS) ===`);
  console.log(`Searching for: "${query}"`);
}, 500);

handleSearch("M");
handleSearch("Ma");
handleSearch("Malaika"); // Only this fires after 500ms


// ─────────────────────────────────────────────────────────────
// 3. FETCH WRAPPER WITH ERROR HANDLING
//    Generic <T> for the expected response data type
//    Returns Promise<ApiResponse<T>> with proper typing
// ─────────────────────────────────────────────────────────────
async function fetchData<T>(
  url: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  try {
    // Destructuring with typed defaults
    const {
      method = "GET",
      headers = { "Content-Type": "application/json" },
      body = null,
    }: FetchOptions = options;

    const response = await fetch(url, { method, headers, body: body ?? undefined });

    if (!response.ok) {
      // Optional chaining on error response
      const errorData = await response.json().catch(() => null) as { message?: string } | null;
      const message: string = errorData?.message ?? "Unknown error occurred";
      throw new Error(`HTTP ${response.status}: ${message}`);
    }

    const data: T = await response.json() as T;

    // Nullish coalescing: return empty object if data is nullish
    return { data: data ?? ({} as T) };

  } catch (error: unknown) {
    const errMsg = error instanceof Error
      ? error.message
      : "Network failure";

    console.error("Fetch Error:", errMsg);
    return { error: true, message: errMsg };
  }
}

// ── TypeScript Usage Example ──
console.log("\n=== Fetch Wrapper (TS) ===");
(async (): Promise<void> => {
  const result = await fetchData<ApiUser>(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  if (result.error) {
    console.log("Error:", result.message);
  } else {
    // Optional chaining with TypeScript type safety
    console.log("User name:", result.data?.name ?? "No name found");
    console.log("City     :", result.data?.address?.city ?? "No city found");
  }
})();


// ─────────────────────────────────────────────────────────────
// 4. ARRAY GROUP-BY FUNCTION
//    Generic <T> for array elements
//    Returns GroupedResult<T> — typed dictionary of T arrays
// ─────────────────────────────────────────────────────────────
function groupBy<T>(
  array: T[],
  keyFn: (item: T) => string
): GroupedResult<T> {
  return array.reduce<GroupedResult<T>>((result, item) => {
    const key: string = keyFn(item);

    // Nullish coalescing: initialize group if it doesn't exist
    result[key] = result[key] ?? [];

    // Spread: non-mutating append to group
    result[key] = [...result[key], item];

    return result;
  }, {});
}

// ── TypeScript Usage Example ──
const students: Student[] = [
  { name: "Malaika", grade: "A", city: "Mandi Bahauddin" },
  { name: "Sara",    grade: "B", city: "Gujrat"          },
  { name: "Ahmed",   grade: "A", city: "Lahore"          },
  { name: "Bilal",   grade: "C", city: "Gujrat"          },
  { name: "Hina",    grade: "B", city: "Mandi Bahauddin" },
];

console.log("\n=== Group By (TS) ===");

// Group by grade — destructuring in typed callback
const byGrade: GroupedResult<Student> = groupBy<Student>(
  students,
  ({ grade }: Student): string => grade
);
console.log("By Grade:", JSON.stringify(byGrade, null, 2));

// Group by city
const byCity: GroupedResult<Student> = groupBy<Student>(
  students,
  (s: Student): string => s.city
);
console.log("By City:", JSON.stringify(byCity, null, 2));


// ─────────────────────────────────────────────────────────────
// EXPORT all utilities
// ─────────────────────────────────────────────────────────────
export { deepClone, debounce, fetchData, groupBy };
export type { Student, GroupedResult, FetchOptions, ApiResponse, ApiUser };
// End of toolkit.ts | Assignment #2 Complete
