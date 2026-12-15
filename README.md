# graduation-message-show

졸업식 메시지 상영관

선생님이 학생들의 익명 문구를 넣고 승인한 뒤, 10가지 등장 스타일과 시간을 골라 16:9 전체화면으로 상영하는 웹 화면입니다.

- 로그인하지 않으면 **체험 모드**: 예시 문구 300개, 이 브라우저에만 저장
- 선생님 계정으로 로그인하면 **학교 저장소(Firebase)** 에 저장: 어느 컴퓨터에서든 같은 목록

## 배포 (Vercel)

1. [vercel.com](https://vercel.com)에 GitHub로 로그인 → **Add New > Project** → `graduation-message-show` 가져오기(Import)
2. Framework Preset은 **Other**, Build Command와 Output Directory는 비워 둔 채 **Deploy**
3. `https://프로젝트이름.vercel.app` 주소가 생깁니다. 이후 `main`에 올리는 변경은 자동으로 다시 배포됩니다.

여기까지만 하면 **체험 모드**(예시 문구 300개, 브라우저 저장)로 바로 쓸 수 있습니다.

## 로그인·저장 켜기 (Firebase, 처음 한 번)

1. [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트를 만듭니다.
2. **Authentication > 로그인 방법**에서 `이메일/비밀번호`를 사용 설정합니다.
3. **Firestore Database**를 만듭니다(프로덕션 모드).
4. **Firestore > 규칙** 탭에 이 레포의 `firestore.rules` 내용을 붙여 넣고 **게시**합니다.
5. **프로젝트 설정 > 내 앱 > 웹 앱 추가** 후 나오는 `firebaseConfig` 값을 `firebase-config.js`에 붙여 넣고 `main`에 올립니다. Vercel이 자동으로 다시 배포합니다.

(Firebase 설정값의 apiKey는 공개돼도 되는 값입니다. 데이터 보호는 4번의 보안 규칙이 맡습니다.)

## 선생님 계정 추가

아이디/비밀번호 로그인은 아이디 뒤에 `@school.local`을 붙인 이메일 계정으로 동작합니다. (`firebase-config.js`의 `FB_ID_DOMAIN`으로 바꿀 수 있습니다.)

1. **Authentication > 사용자 > 사용자 추가**: 이메일 `kim@school.local`, 비밀번호 입력
2. **Firestore > 데이터**에서 `teachers` 컬렉션을 만들고 문서 ID를 `kim@school.local`로 추가 (필드는 아무거나, 예: `name: 김선생`)

`teachers`에 등록된 계정만 문구를 읽고 쓸 수 있습니다. 누가 몰래 가입해도 명단에 없으면 아무것도 못 봅니다.

선생님은 화면 오른쪽 위 **선생님 로그인**에서 아이디 `kim`과 비밀번호로 들어가면 됩니다.

## 참고

- 여러 선생님이 동시에 고치면 마지막에 저장한 내용이 남습니다. 문구 승인은 한 분이 마무리하는 걸 권합니다.
- 문구는 학교 전체에서 하나의 목록(`shows/main`)으로 관리됩니다. 문구 수천 개까지 문제없습니다.
- 엑셀(.xlsx) 읽기는 인터넷에서 SheetJS를 받아 오므로 인터넷 연결이 필요합니다.
