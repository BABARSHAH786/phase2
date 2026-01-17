// // "use client";

// // import { useState, FormEvent } from "react";
// // import { useRouter } from "next/navigation";
// // import Link from "next/link";
// // import { signIn } from "@/lib/auth";

// // export default function SignInPage() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);

// //   const handleSubmit = async (e: FormEvent) => {
// //     e.preventDefault();
// //     setError("");

// //     if (!email.includes("@")) {
// //       setError("Please enter a valid email address");
// //       return;
// //     }

// //     setIsLoading(true);

// //     try {
// //       const response = await signIn(email, password);
// //       if (response.user) {
// //         router.push("/tasks");
// //       }
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : "Failed to sign in");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <div>
// //       <div className="text-center mb-8">
// //         <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
// //           Welcome back
// //         </h1>
// //         <p className="text-gray-600 dark:text-gray-400">
// //           Don&apos;t have an account?{" "}
// //           <Link
// //             href="/signup"
// //             className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors dark:text-indigo-400"
// //           >
// //             Sign up free
// //           </Link>
// //         </p>
// //       </div>

// //       <form className="space-y-5" onSubmit={handleSubmit}>
// //         {error && (
// //           <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
// //             <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //             </svg>
// //             <span className="text-sm">{error}</span>
// //           </div>
// //         )}

// //         <div>
// //           <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
// //             Email address
// //           </label>
// //           <input
// //             id="email"
// //             type="email"
// //             autoComplete="email"
// //             required
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             placeholder="you@example.com"
// //             className="input-field"
// //           />
// //         </div>

// //         <div>
// //           <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
// //             Password
// //           </label>
// //           <input
// //             id="password"
// //             type="password"
// //             autoComplete="current-password"
// //             required
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             placeholder="Enter your password"
// //             className="input-field"
// //           />
// //         </div>

// //         <button
// //           type="submit"
// //           disabled={isLoading}
// //           className="w-full btn-primary py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
// //         >
// //           {isLoading ? (
// //             <span className="flex items-center justify-center gap-2">
// //               <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
// //                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
// //                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
// //               </svg>
// //               Signing in...
// //             </span>
// //           ) : (
// //             "Sign in"
// //           )}
// //         </button>
// //       </form>

// //       <div className="mt-8">
// //         <div className="relative">
// //           <div className="absolute inset-0 flex items-center">
// //             <div className="w-full border-t border-gray-200" />
// //           </div>
// //           <div className="relative flex justify-center text-sm">
// //             <span className="px-4 bg-white dark:bg-black text-gray-500">New to TaskFlow?</span>
// //           </div>
// //         </div>

// //         <Link
// //           href="/signup"
// //           className="mt-4 w-full btn-secondary py-3.5 flex items-center justify-center"
// //         >
// //           Create a free account
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // }


// // new
// "use client";

// import { useState, FormEvent } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { signIn } from "@/lib/auth";

// export default function SignInPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setError("");

//     if (!email.includes("@")) {
//       setError("Enter a valid email");
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const data = await signIn(email, password);
//       if (data.user) router.push("/tasks");
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to sign in");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-4 text-center">Welcome back</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {error && <p className="text-red-600">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           required
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-2 border rounded"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           required
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full p-2 border rounded"
//         />

//         <button
//           type="submit"
//           disabled={isLoading}
//           className="w-full py-3 bg-indigo-600 text-white rounded disabled:opacity-50"
//         >
//           {isLoading ? "Signing in..." : "Sign in"}
//         </button>
//       </form>

//       <p className="mt-4 text-center">
//         Don't have an account?{" "}
//         <Link href="/signup" className="text-indigo-600 hover:underline">
//           Sign up
//         </Link>
//       </p>
//     </div>
//   );
// }




// new
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      const data = await signIn(email, password);

      // 🔐 Store JWT token
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      // ✅ Redirect after successful login
      if (data?.user) {
        router.push("/tasks");
      } else {
        throw new Error("Invalid login response");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to sign in"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Welcome back
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded bg-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-indigo-600 text-white rounded disabled:opacity-50"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-indigo-600 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
