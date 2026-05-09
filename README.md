# js-ts-toolkit

A modern JavaScript and TypeScript utility toolkit built as part of **CS408 Assignment #2**.

**Author:** Malaika Shehzadi | BS Computer Science | University of Gujrat

---

## 📁 Project Structure

```
js-ts-toolkit/
├── toolkit.js       ← JavaScript version (ES6+ modern features)
├── toolkit.ts       ← TypeScript version (interfaces, generics, types)
└── README.md        ← This file
```

---

## 🚀 How to Run

### Run JavaScript version (No setup needed)
```bash
node toolkit.js
```

### Run TypeScript version

**Step 1 — Install TypeScript**
```bash
npm install -g typescript
```

**Step 2 — Compile TypeScript to JavaScript**
```bash
tsc toolkit.ts
```

**Step 3 — Run the compiled file**
```bash
node toolkit.js
```

---

## 🛠️ Utilities Included

### 1. `deepClone(obj)` — Deep Clone an Object

Creates a completely independent copy of any nested object or array.

**JS Example:**
```javascript
const original = {
  name: "Malaika",
  address: { city: "Mandi Bahauddin" }
};

const cloned = deepClone(original);
cloned.address.city = "Gujrat";

console.log(original.address.city); // "Mandi Bahauddin" (unchanged)
console.log(cloned.address.city);   // "Gujrat"
```

**TS Example:**
```typescript
interface UserProfile {
  name: string;
  address: { city: string };
}
const cloned = deepClone<UserProfile>(original);
```

---

### 2. `debounce(func, delay)` — Debounce Function

Delays function execution until after the user stops calling it for `delay` milliseconds. Perfect for search inputs, window resize handlers, etc.

**JS Example:**
```javascript
const handleSearch = debounce((query) => {
  console.log(`Searching: ${query}`);
}, 500);

handleSearch("M");
handleSearch("Ma");
handleSearch("Malaika"); // Only this fires — after 500ms
```

**TS Example:**
```typescript
const handleSearch = debounce((query: string): void => {
  console.log(`Searching: ${query}`);
}, 500);
```

---

### 3. `fetchData(url, options)` — Fetch Wrapper with Error Handling

A safe wrapper around the Fetch API with built-in error handling, async/await, optional chaining, and nullish coalescing.

**JS Example:**
```javascript
const user = await fetchData("https://jsonplaceholder.typicode.com/users/1");
console.log(user?.name ?? "No name");
console.log(user?.address?.city ?? "No city");
```

**TS Example:**
```typescript
const result = await fetchData<ApiUser>("https://jsonplaceholder.typicode.com/users/1");
console.log(result.data?.name ?? "No name");
```

**Options:**
```javascript
const result = await fetchData("https://api.example.com/data", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Malaika" })
});
```

---

### 4. `groupBy(array, keyFn)` — Array GroupBy

Groups array elements into an object by a key returned from a callback function.

**JS Example:**
```javascript
const students = [
  { name: "Malaika", grade: "A" },
  { name: "Sara",    grade: "B" },
  { name: "Ahmed",   grade: "A" },
];

const byGrade = groupBy(students, ({ grade }) => grade);
// Result:
// {
//   "A": [{ name: "Malaika", grade: "A" }, { name: "Ahmed", grade: "A" }],
//   "B": [{ name: "Sara",    grade: "B" }]
// }
```

**TS Example:**
```typescript
const byGrade = groupBy<Student>(students, ({ grade }: Student): string => grade);
```

---

## 💡 Modern JS/TS Concepts Used

| Concept | Where Used |
|---|---|
| **Destructuring** | `groupBy` callback, `fetchData` options |
| **Rest / Spread** | `debounce` args, `groupBy` array building |
| **Optional Chaining** (`?.`) | `fetchData` error handling & response |
| **Nullish Coalescing** (`??`) | `fetchData` fallback, `groupBy` init |
| **Async / Await** | `fetchData` function |
| **Closures** | `debounce` timer variable |
| **Generics** (`<T>`) | All 4 functions in TypeScript version |
| **Interfaces** | `Student`, `FetchOptions`, `ApiUser`, etc. |
| **Return Types** | Every TypeScript function |

---

## 📌 Commit History

| Commit | Message |
|---|---|
| 1 | `Initial commit` |
| 2 | `Add JavaScript toolkit (toolkit.js)` |
| 3 | `Add TypeScript toolkit (toolkit.ts)` |
| 4 | `Add README with usage examples` |
| 5 | `Final cleanup and PR merge` |

---

## 🔗 Links

- **GitHub Repo:** https://github.com/malaikashehzadi306-rgb/js-ts-toolkit
- **LMS Submission:** CS408 — Assignment #2
## Author
Malaika Shehzadi | BS Computer Science | University of Gujrat