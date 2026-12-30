/* 2027 종합평가 앱 설정 — HR 담당자가 이 파일만 수정합니다. */
window.CNQ_CONFIG = {
  // Microsoft Entra 관리 센터 > 앱 등록 > 개요 화면의 값을 붙여 넣습니다.
  tenantId: "1f7669cb-0a4f-4e6f-a567-7c852ca7ee6a",   // 디렉터리(테넌트) ID
  clientId: "17371fb7-9d65-4101-967c-328a8192688a",   // 애플리케이션(클라이언트) ID

  // 평가 데이터를 저장할 SharePoint 사이트 주소 (예: https://cnqmedical.sharepoint.com/sites/HR)
  siteUrl: "https://cnqkoreacom.sharepoint.com/sites/eval2027",
  // 성과 자료 문서함(평가_성과자료) ID
  fileLibraryId: "0559444a-2aba-4f07-b476-091fca93fdf3",

  // 접속을 허용할 이메일 도메인 (이 도메인이 아닌 계정은 로그인해도 평가 화면에 들어갈 수 없음)
  allowedDomain: "cnqmedical.com",

  // HR·대표이사 계정 (대표자평가·종합평가표·HR 관리 화면 권한, 성과 파일 공유 대상)
  hrEmails: ["hnjeong@cnqmedical.com", "jsky36@cnqmedical.com"],
  ceoEmail: "jmlee@cnqmedical.com",

  // HR 담당자 본인(평가 명단 이름). 이 사람에 대한 동료평가·대표자평가는 별도 목록(평가_동료_HR, 평가_대표_HR)에 저장되며
  // HR 계정에서는 보이지 않고 대표이사만 열람합니다.
  hrSelf: "정하늘",

  // 역량 요구수준: 평가 기준일 기준 근속연수로 정함. [근속 n년 미만, 최저 단계, 최고 단계] 순서. 입사일은 [HR 관리 > 4. 입사일]에 입력(HR·대표이사만 열람)
  tenureBase: "2026-12-31",
  reqRule: [[1, 1, 2], [5, 2, 3], [999, 4, 4]],   // [근속 n년 미만, 최저, 최고]: 1년 미만 1~2단계 · 1~5년 미만 2~3단계 · 5년 이상 4단계
  // 최저 단계 이상이면 '충족', 최고 단계를 넘으면 '기대 이상'

  // 로그인 계정의 표시 이름이 평가 명단 이름과 다를 때만 적습니다. 예: "abc@cnqmedical.com": "김승현"
  alias: {
    "jsky36@cnqmedical.com": "정하늘"   // hnjeong@과 동일인(정하늘)의 다른 계정
  }
};
