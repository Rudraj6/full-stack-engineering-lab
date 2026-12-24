import useCounter from "../hooks/useCounter";
import useDocumentTitle from "../hooks/useDocumentTitle";

export const CounterOne = () => {
  const { count, increase } = useCounter();

  useDocumentTitle(`Counter One: ${count}`);

  return (
    <>
      <h2>Counter: {count}</h2>
      <button onClick={increase}>Increase</button>
    </>
  );
};

