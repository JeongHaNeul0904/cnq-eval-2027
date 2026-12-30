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

  // 접속 허용 계정 (2026-12-30 Microsoft 365 디렉터리 기준 현직 평가 대상 17명 + 대표이사 + HR 별칭)
  // 메일 주소를 그대로 공개하지 않도록 SHA-256 해시로 저장. 목록에 없는 계정은 회사 도메인이어도 접속 불가.
  // 인원 변경 시: HR 관리 화면 하단 [계정 해시 만들기]로 해시를 만들어 아래에 추가·삭제
  allowedUsers: {
    "7c946b843df4b6f3043bcc09969f02ffe69e25f7c64ac03f60603d7f27c33172": "김승현",
    "03b890d4a280ee8567e16cc8d795c92c1ee3e7ac8d86d21b51982a2d605597a8": "이동은",
    "6f0a58a2e29d61a97d3273231db579b481df39127aa783ea479378e58e9200db": "김용국",
    "34ec32f3add2f40c201563b1e191358eca6f74beca9d7617cbf99b652af95bc8": "양덕열",
    "9bb3e50945d86cb834f653c9b569c9e1c5bb92f6ccb5412f8a6df0e629ab43ed": "윤성필",
    "97aa2e1886e38c0ecafd13337ba0a16e4f1d211bedc724bdc063288308779623": "최창성",
    "55ebf99eb056ad72c43e07d97a5dc85bb4a01d2aa9e2c9eb48ce4e28aa16b141": "안용석",
    "1b83d61cbe54ff028706063d188d5f83c39d67f9996fd09659034f1688ce8b20": "송영훈",
    "e606f5a740a7fe2183c0306fa0403a9f126115b44434cfe6902364ae2c8ced02": "윤희빈",
    "51ef4b791dfff185f61c7e5541ed1fcf8b19895a6c4b3546a688fb42465c5088": "최현욱",
    "5f54746f22e1953e3ec83091f3503b96d3df5ecf567a2b2bd7563eea4e7f65b1": "박근수",
    "113de357cdeb1f2968ca6cd2fd61428d58e3f62a0ec6e1d0c6c5b6e561049b90": "김도훈",
    "72f052ddb3c65e7bf94c614fcecdb097369fc029d49dbd83bafdb1db7328dfea": "장수빈",
    "8e4c7e5b07e3e7393ca766d4fa6da43cfecec35f7a592ea0b6c599714229ee3e": "배민경",
    "1b7d7b40447f0861373fc6626d4c901e251a4f27980a343f54de11170c1294ed": "정하늘",
    "a937404ce73037f7bc5a167ed934a891efda13f7b4658fa0663ff2ac8bb078b3": "정하늘",
    "c79a86a3901a0c12d59d8b3e27c08fe65c900a30cc816c0ca5fbcdfdd3578a99": "임세환",
    "bd23884e64ee89f84b16d68ea1d3c1eb2a5e4bb567e275f8da870ec6659dabd2": "윤중원",
    "1d2812a9ab0db4762cbfc0a58a89d37950b55df452348c7214db38760ecbef72": "대표이사"
  },

  // 로그인 계정의 표시 이름이 평가 명단 이름과 다를 때만 적습니다. 예: "abc@cnqmedical.com": "김승현"
  alias: {
    "jsky36@cnqmedical.com": "정하늘"   // hnjeong@과 동일인(정하늘)의 다른 계정
  }
};
