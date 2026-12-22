export default function getBatteryState(percent) {
  const state = [
    { color: "red", message: "배터리가 방전되었습니다." },
    { color: "red", message: "배터리가 부족합니다." },
    { color: "yellow", message: "배터리 충전이 필요합니다." },
    { color: "green", message: "배터리 사용 가능" },
    { color: "green", message: "충전이 완료되었습니다." },
  ];

  // 전달받은 퍼센트에 따라 문자열 반환
  if (!percent) return { percent, ...state[0] };
  else if (percent <= 20) return { percent, ...state[1] };
  else if (percent <= 50) return { percent, ...state[2] };
  else if (percent <= 90) return { percent, ...state[3] };
  else return { percent, ...state[4] };
}
