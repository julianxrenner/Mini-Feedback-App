import { useState } from "react";

const Button = (props) => {
  return <button onClick={props.onClick}>{props.text}</button>;
};

const StatisticLine = (props) => {
  return <tr><td>{props.name}: </td><td>{props.value}{props.symbol}</td></tr>;
};

const Statistics = (props) => {
  let all = props.good + props.bad + props.neutral;
  if (all > 0) {
    return (
      <table>
        <StatisticLine name={'Good'} value={props.good}/>
        <StatisticLine name={'Neutral'} value={props.neutral}/>
        <StatisticLine name={'Bad'} value={props.bad}/>
        <StatisticLine name={'All'} value={props.counter/all}/>
        <StatisticLine name={'Average'} value={props.good}/>
        <StatisticLine name={'Positive'} value={(props.good / all) * 100} symbol={'%'}/>
      </table>
    );
  }
  return (
    <>
      <h2>No Feedback Given Yet</h2>
    </>
  );
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [counter, setCounter] = useState(0);

  const addToGood = () => {
    let newValue = good + 1;
    let newCount = counter + 1;
    setGood(newValue);
    setCounter(newCount);
  };
  const addToNeutral = () => {
    let newValue = neutral + 1;
    setNeutral(newValue);
  };
  const addToBad = () => {
    let newValue = bad + 1;
    let newCount = counter - 1;
    setBad(newValue);
    setCounter(newCount);
  };

  return (
    <div>
      <h1>Please Give Feedback</h1>
      <Button text={"Good"} onClick={addToGood} />
      <Button text={"Neutral"} onClick={addToNeutral} />
      <Button text={"Bad"} onClick={addToBad} />
      <h1>Statistics</h1>
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        counter={counter}
      />
    </div>
  );
};

export default App;
