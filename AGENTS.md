# AGENTS.md

## 프로젝트 목적

이 프로젝트는 간단한 운동 기록 서비스를 구현하기 위한 Mini Project이다.

현재 목표 기능은 다음 두 가지이다.

1. 운동 기록 등록
2. 운동 기록 목록 조회

프로젝트는 학습과 실습을 목적으로 하므로 구조와 구현을 가능한 한 단순하게 유지한다.

## 프로젝트 구성

프로젝트는 Frontend와 Backend를 분리하여 관리한다.

```text
project/
├─ front/
└─ back/
```

- `front`: 사용자 화면과 Backend API 호출 담당
- `back`: REST API와 데이터 저장 및 조회 담당

## Frontend 기술

Frontend는 다음 기술을 사용한다.

- React
- Vite
- JavaScript

Frontend 관련 코드는 `front` 디렉터리에 작성한다.

현재 규모에서는 불필요하게 복잡한 상태 관리, 라우팅 또는 UI 라이브러리를 추가하지 않는다.

## Backend 기술

Backend는 다음 기술을 사용한다.

- Java 21
- Spring Boot
- Gradle
- Oracle Database 21c

Backend 관련 코드는 `back` 디렉터리에 작성한다.

Oracle 연동에 필요한 설정은 실제 데이터베이스 기능을 구현하는 시점에 추가한다.

## Backend 기본 구조

Backend의 기본 패키지는 다음과 같다.

```text
com.example.workout
├─ WorkoutApplication.java
└─ workout/
   ├─ WorkoutController.java
   ├─ WorkoutRepository.java
   └─ Workout.java
```

각 파일의 역할은 다음과 같다.

- `WorkoutApplication`: Spring Boot 애플리케이션 실행
- `WorkoutController`: 운동 기록 관련 HTTP 요청과 응답 처리
- `WorkoutRepository`: 운동 기록 저장 및 조회
- `Workout`: 운동 기록 데이터 및 데이터베이스 테이블 매핑

현재 기능이 단순한 동안에는 별도의 `service`, `dto` 계층을 만들지 않는다. 업무 로직이 복잡해질 경우 필요성을 검토한 후 추가한다.

## REST API 사용

Frontend와 Backend는 REST API를 사용해 통신한다.

운동 기록 기능의 기본 API는 다음 형식을 따른다.

```text
POST /api/workouts
GET  /api/workouts
```

- `POST /api/workouts`: 운동 기록 등록
- `GET /api/workouts`: 운동 기록 목록 조회

API 요청과 응답에는 JSON을 사용한다.

기존 API 경로나 요청·응답 구조를 변경할 때는 Frontend에 미치는 영향도 함께 확인한다.

## Library 관리

프로젝트에 불필요한 Library를 추가하지 않는다.

새로운 Library를 추가하기 전 다음 내용을 확인한다.

- 현재 기능 구현에 반드시 필요한지
- 기존 JavaScript, React 또는 Spring Boot 기능으로 해결할 수 없는지
- 유지보수 부담에 비해 얻는 이점이 충분한지

Library를 추가했다면 작업 결과에 추가한 Library와 사용 목적을 설명한다.

## Secret 관리

데이터베이스 비밀번호, API Key, Token 등의 Secret을 코드에 직접 작성하지 않는다.

Secret은 다음과 같은 외부 설정 방법을 사용한다.

- 환경 변수
- Git에서 제외된 로컬 설정 파일
- 배포 환경의 Secret 관리 기능

실제 Secret이 포함된 파일은 Git에 커밋하지 않는다. 예제 설정이 필요하면 실제 값 대신 명확한 placeholder를 사용한다.

## 기존 파일 보호

기존 파일을 이유 없이 대량으로 삭제하거나 전체 내용을 교체하지 않는다.

변경할 때는 다음 원칙을 따른다.

- 요청과 관련된 파일만 수정한다.
- 기존 코드와 설정을 가능한 한 유지한다.
- 대량 삭제가 필요하다면 먼저 대상과 이유를 설명한다.
- 사용자 작업으로 보이는 변경 사항을 임의로 되돌리지 않는다.
- 삭제나 덮어쓰기 전에 변경 범위를 확인한다.

## 변경 계획 공유

여러 파일 또는 Frontend와 Backend에 걸친 큰 변경을 시작하기 전에 다음 내용을 먼저 설명한다.

- 변경 목적
- 변경할 주요 파일
- 예상되는 구조 변화
- Library 또는 설정 추가 여부
- 기존 기능에 미칠 수 있는 영향

작은 오타 수정처럼 영향이 제한적인 변경에는 간단한 설명만 제공할 수 있다.

## Build 및 테스트

구현을 완료한 후 변경 범위에 맞는 Build 또는 테스트를 수행한다.

Frontend에서는 기본적으로 다음 명령을 사용한다.

```powershell
cd front
npm run build
```

Backend에서는 기본적으로 다음 명령을 사용한다.

```powershell
cd back
.\gradlew.bat build
```

필요한 테스트가 존재한다면 관련 테스트도 실행한다.

Build나 테스트에 실패하면 실패 사실을 숨기지 않고 다음 내용을 설명한다.

- 실패한 명령
- 주요 오류 메시지
- 추정 원인
- 해결 여부 또는 남은 문제

## 작업 결과 보고

작업 마지막에는 다음 내용을 설명한다.

- 구현하거나 변경한 내용
- 변경한 파일 목록과 각 파일의 역할
- 추가하거나 제거한 Library
- 실행한 Build 또는 테스트 명령
- Build 및 테스트 결과
- 해결하지 못한 오류나 후속 작업

변경하지 않은 기능을 구현한 것처럼 보고하지 않는다.
