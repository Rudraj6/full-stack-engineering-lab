import useCounter from "../hooks/useCounter";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useWindowSize from "../hooks/useWindowSize";

const Dashboard = () => {
  const { count, increase } = useCounter();
  const { width, height } = useWindowSize();

  useDocumentTitle(`Dashboard | Count: ${count}`);

  return (
    <div>
      <h1>Custom Hooks Dashboard</h1>

      <section>
        <h2>Counter: {count}</h2>
        <button onClick={increase}>Increase</button>
      </section>

      <section>
        <h2>Browser Window Size</h2>
        <p>Width: {width}px</p>
        <p>Height: {height}px</p>
      </section>
    </div>
  );
};

export default Dashboard;