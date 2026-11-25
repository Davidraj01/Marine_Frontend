import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

// Live volunteer count. JoinVolunteerFormInline bumps counters/volunteers in
// the same transaction that saves each new volunteer (it's also what issues
// the MBCT-#### IDs), so subscribing to this one document gives every open
// page the new total the moment anyone signs up — no polling, no server code.
// Returns null until the first value arrives (or if it can't be read).
export default function useVolunteerCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "counters", "volunteers"),
      (snap) => setCount(snap.exists() ? snap.data().count ?? 0 : 0),
      (err) => console.error("Volunteer count unavailable:", err.message),
    );
    return () => unsubscribe();
  }, []);

  return count;
}
