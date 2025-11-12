import styles from "./App.module.css";
import DisplayArea from "./components/DisplayArea";
import ButtonContainer from "./components/ButtonContainer";
import { useState } from "react";

function App() {
  const [calValue, setcalValue] = useState("");

  const onButtonClick = (ButtonText) => {
    if (ButtonText === "C") {
      setcalValue("");
    } else if (ButtonText === "=") {
      let evaluate = eval(calValue);
      setcalValue(evaluate);
    } else {
      let newDisplayValue = calValue + ButtonText;
      setcalValue(newDisplayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <DisplayArea displayValue={calValue} />
      <ButtonContainer onButtonClick={onButtonClick} />
    </div>
  );
}

export default App;
