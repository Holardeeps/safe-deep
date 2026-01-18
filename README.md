# SafeDep Frontend Assignment

This project is a Next.js application built as part of the SafeDep Frontend assignment. It allows you to view package-related information by navigating to a dynamic route based on ecosystem, package name, and version.

---

## 🚀 Getting Started

Follow the steps below to run the application locally.

### 1️⃣ Clone the repository

```bash
git clone <REPOSITORY_URL>
cd <REPOSITORY_FOLDER>
```

---

### 2️⃣ Install dependencies

Make sure you have **Node.js (v18 or later recommended)** installed.

```bash
npm install
```

---

### 3️⃣ Start the development server

```bash
npm run dev
```

Once the server starts, the app will be available at:

```
http://localhost:3000
```

---

## 🧭 Using the App

The application uses a **dynamic route** to display data.

### URL Format

```
http://localhost:3000/p/{ecosystem}/{name}/{version}
```

### Example

```
http://localhost:3000/p/npm/react/18.2.0
```

### Route Parameters

| Parameter   | Description                     |
| ----------- | ------------------------------- |
| `ecosystem` | Package ecosystem (e.g. `npm`)  |
| `name`      | Package name (e.g. `react`)     |
| `version`   | Package version (e.g. `18.2.0`) |

Replace the values with any valid package details you want to inspect.

---

## 🛠 Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**

---

## 📌 Notes

- Ensure the development server is running before visiting any routes.
- Invalid routes or unexpected errors are handled using Next.js `error.tsx` and `loading.tsx` conventions.

---

## 📄 License

This project is provided for evaluation purposes as part of the SafeDep.
