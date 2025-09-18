import { useEffect, useState } from "react";

export default function Demo() {
  const [age, setAge] = useState(0);
// Variante 1
// bei Mouth
// bei Update
// bei Render
// bei Unmount
  useEffect(() => {
    console.log("Hello Demo");
    });
    const [weight, setWeight] = useState(0);
// Variant 2- mit Leer Array(Massif)
// nur bei Mount
    useEffect(() => {
    console.log("Hello Demo Vol.2");
    }, []);

    // Variante 3- mit Abhängigkeit
    // bei Mount
    // bei Update von age
    useEffect(() => {
      console.log("Hello Demo Vol.3");
      }, [age]);

  return (
    <div>
      <h2>Demo Age: {age} Weight: {weight}</h2>
      <button type="button" onClick={() => setAge((prev) => prev + 1)}>
        +1 Age
      </button>
      <button type="button" onClick={() => setWeight((prev) => prev + 1)}>
        +1 Weight
      </button>
    </div>
  );
}
