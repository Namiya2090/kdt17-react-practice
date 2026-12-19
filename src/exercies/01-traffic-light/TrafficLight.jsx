import { useState, useRef } from "react";
import styles from "./TrafficLight.module.css";

function TrafficLight() {
  // 신호등
  const trafficLight = useRef(null);

  // 켜진 신호등의 인덱스
  const [index, setIndex] = useState(0);

  // 알림 메세지
  const signals = [
    { color: "red", message: "멈추세요!" },
    { color: "yellow", message: "주의하세요!" },
    { color: "green", message: "출발하세요!" },
  ];

  // 다음 신호등 켜기
  function nextSignal() {
    setIndex((prev) => (prev + 1) % [...trafficLight.current.children].length);
  }

  // 이전 신호등 켜기
  function prevSignal() {
    const length = [...trafficLight.current.children].length;
    setIndex((prev) => (prev - 1 + length) % length);
  }

  // 신호등 초기화
  function resetSignal() {
    setIndex(0);
  }

  return (
    <main
      className={`${styles.trafficApp} ${styles[`${signals[index].color}`]}`}
    >
      <h1>TRAFFIC LIGHT</h1>

      <div className={styles.trafficLight} ref={trafficLight}>
        <div
          className={`${styles.light} ${index === 0 ? styles.active : ""}`}
        ></div>
        <div
          className={`${styles.light} ${index === 1 ? styles.active : ""}`}
        ></div>
        <div
          className={`${styles.light} ${index === 2 ? styles.active : ""}`}
        ></div>
      </div>

      <p className={styles.message}>{signals[index].message}</p>

      <div className={styles.actions}>
        <button type="button" onClick={prevSignal}>
          이전 신호
        </button>
        <button type="button" onClick={nextSignal}>
          다음 신호
        </button>
        <button type="button" onClick={resetSignal}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
