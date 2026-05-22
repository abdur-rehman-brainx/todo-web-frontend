# React learning tasks — explanations

This document mirrors the five demos on the main page: what each task teaches, which files to open, and the core ideas in plain language.

---

## Task 1 — Counter (`useState`, button, increment)

**Files:** `src/components/Counter.tsx`

**What it does:** A number in React state starts at `0`. Each button click runs a state updater so React re-renders and the UI shows the new count.

**Ideas:**

- `useState(0)` returns `[currentValue, setter]`.
- Prefer `setCount((c) => c + 1)` when the new value depends on the previous one so updates stay correct even if React batches multiple updates.

---

## Task 2 — UserCard (typed props: `name` + `age`)

**Files:** `src/components/UserCard.tsx`

**What it does:** A small presentational component that receives `name` and `age` as props.

**Ideas:**

- TypeScript `UserCardProps` documents the contract: callers must pass a string and a number.
- Destructuring in the parameter list (`{ name, age }`) keeps the component body simple and matches common React style.

---

## Task 3 — Input field (typed `onChange`, show text)

**Files:** `src/components/TypedInput.tsx`

**What it does:** A controlled input: the input’s `value` always comes from React state, and `onChange` updates that state with what the user typed. The paragraph below echoes the same state.

**Ideas:**

- `ChangeEvent<HTMLInputElement>` types the event so `e.target.value` is a string and tooling catches mistakes (e.g. wrong element type).
- “Controlled” means React is the source of truth for the field value, which makes testing and predictable UI easier than reading the DOM directly.

---

## Task 4 — Fetch fake API (typed response, list users)

**Files:** `src/components/FakeApiUsers.tsx`, `src/types/fakeApi.ts`

**What it does:** On mount, the component fetches a small list of users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users), parses the JSON, maps each item to a `FakeApiUser` shape, and renders a list.

**Ideas:**

- `FakeApiUser` describes the fields you actually use in the UI; you do not have to type every field the API can return.
- `useEffect` with a cleanup flag avoids calling `setState` after unmount if the user navigates away quickly.
- `unknown` + narrowing is safer than blindly casting the whole response to an array type.

---

## Task 5 — Optional chaining (nested object)

**Files:** `src/components/OptionalChainingDemo.tsx`

**What it does:** Several sample profiles have different depths of nesting. Helper functions read `company → address → city` and `… → geo → lat` using optional chaining (`?.`) and nullish coalescing (`??`) for fallbacks.

**Ideas:**

- `a?.b?.c` short-circuits: if `a` or `b` is `null`/`undefined`, the whole expression is `undefined` instead of throwing.
- `value ?? '(fallback)'` picks the right side only when `value` is `null` or `undefined` (not when it is `''` or `0`, unlike `||`).

---

## Main page wiring

**File:** `src/App.tsx`

The app imports each demo, shows a checklist of all five tasks at the top, then renders one section per task so you can run the app and read this file side by side.
