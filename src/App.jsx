import { useState } from "react";
import PageRemote from "./exercies/ETC/page-remote-controller";
import TrafficLight from "./exercies/01-traffic-light/TrafficLight";
import Battery from "./exercies/02-battery/Battery";

// 페이지 객체
const pages = [
  { id: 0, Component: TrafficLight, content: "신호등" },
  { id: 1, Component: Battery, content: "배터리" },
];

export default function App() {
  // 현재 페이지의 아이디 상태 관리
  const [currentPageId, setCurrentPageId] = useState(0);
  // pages 객체 항목 중 id 값이 현재 페이지 아이디 값과 같은 항목
  const currentPage = pages.find((page) => page.id === currentPageId);
  // 현재 페이지 객체의 Component
  const { Component } = currentPage ?? {};

  // 전달된 id 값을 현재 페이지 아이디 값으로 설정
  const handlePick = (id) => setCurrentPageId(id);

  return (
    <>
      {/* 페이지 이동 리모컨 컴포넌트 */}
      <PageRemote
        title="페이지 이동"
        pages={pages}
        currentPageId={currentPage?.id}
        onPick={handlePick}
      />
      {Component && <Component />}
    </>
  );
}
