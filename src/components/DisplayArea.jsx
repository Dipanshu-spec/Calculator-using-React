import styles from "./DisplayArea.module.css";

const DisplayArea = ({ displayValue }) => {
  return (<input className={styles.display} type="text" value={displayValue} readOnly/>
  );
}

export default DisplayArea;