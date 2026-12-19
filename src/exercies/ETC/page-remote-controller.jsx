import styles from "./page-remote-controller.module.css";

export default function PageController({
  title,
  pages,
  currentPageId,
  onPick,
}) {
  // id 전달 원리
  // 클릭한 버튼에 맞는 페이지 id를 인수로 onPick 함수를 호출해 부모로 전달

  // 페이지에 맞는 버튼 활성화 원리
  // 클릭한 버튼에 맞는 페이지 id와 현재 페이지 id를 비교해 같으면 active 클래스 추가

  return (
    <div className={styles.controller}>
      <p className={styles.title}>{title}</p>
      <ul className={styles.btnList}>
        {pages.map((page) => (
          <li key={page.id} className={styles.btnItem}>
            <button
              type="button"
              onClick={() => onPick(page.id)}
              className={`${styles.btn} ${page.id === currentPageId ? styles.active : ""}`}
            >
              {page.content}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
