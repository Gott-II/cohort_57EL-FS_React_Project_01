import { useState } from 'react';

export default function Counter() {
  const [counter, setCounter] = useState(0);
  
  function addOne() {
    setCounter(counter + 1); // Increment counter by 1
  }

  function DekrementTwo() {
    setCounter((prev) => prev- 2); // Dekrement counter by 1
  }
function handleResetCounter() {
    setCounter(0); // Reset counter to 0
  }
 // переменная состояния == state
  // функция setter - вызывать рендер компонента
  // Что нужно запомнить о каждом хук?
  // - что принимает? Начальное значение переменной состояния.
  // - что возвращает? Создает стейт, изменения которго вызывают ререндер

  return (
    <div>
      <h2>{counter}</h2>

      <button onClick={addOne}>Increment(+1)</button>

      <button onClick={handleResetCounter}>Reset Counter</button>

      <button onClick={DekrementTwo}>Dekrement(-2)</button>

    </div>
  );
}
