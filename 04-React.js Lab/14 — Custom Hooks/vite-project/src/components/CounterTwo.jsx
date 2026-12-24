import useCounter from "../hooks/useCounter";

const CounterTwo = () => {
  const { count, increase } = useCounter();

  return (
    <>
      <h2>Counter Two: {count}</h2>
      <button onClick={increase}>Increase Two</button>
    </>
  );
};

export default CounterTwo;