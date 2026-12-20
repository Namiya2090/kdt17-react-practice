// 상태 메시지
const stateMessage = [
  "배터리가 방전되었습니다.",
  "배터리가 부족합니다.",
  "배터리 충전이 필요합니다.",
  "배터리 사용 가능",
  "충전이 완료되었습니다.",
];
// 상태 색상
const stateColor = ["red", "yellow", "green"];

export default function getBatteryState(percent) {
  // 전달받은 퍼센트에 따라 문자열 반환
  if (!percent) {
    return { stateMessage: stateMessage[0], stateColor: stateColor[0] };
  } else if (percent <= 20) {
    return { stateMessage: stateMessage[1], stateColor: stateColor[0] };
  } else if (percent <= 50) {
    return { stateMessage: stateMessage[2], stateColor: stateColor[1] };
  } else if (percent <= 90) {
    return { stateMessage: stateMessage[3], stateColor: stateColor[2] };
  } else {
    return { stateMessage: stateMessage[4], stateColor: stateColor[2] };
  }
}
