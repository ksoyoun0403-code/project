# Workout Record Mini Project

운동 기록 등록 및 목록 조회 기능을 만들기 위한 Mini Project입니다.

사용 기술은 다음과 같습니다.

- `front`: React + Vite
- `back`: Java 21 + Spring Boot + Spring Data JPA
- Database: Oracle Database 21c

현재 운동 기록 등록 기능을 제공합니다.

## Frontend 실행

```powershell
cd front
npm install
npm run dev
```

## Backend 실행

```powershell
cd back
$env:SPRING_DATASOURCE_URL="jdbc:oracle:thin:@localhost:1521:XE"
$env:SPRING_DATASOURCE_USERNAME="C##LG_DB"
$env:SPRING_DATASOURCE_PASSWORD="<Oracle 비밀번호>"
$env:SPRING_DATASOURCE_DRIVER_CLASS_NAME="oracle.jdbc.OracleDriver"
$env:SPRING_JPA_HIBERNATE_DDL_AUTO="update"
.\gradlew.bat bootRun
```

Oracle 비밀번호는 코드나 설정 파일에 저장하지 않고 실행 환경 변수로 전달합니다.

## 운동 기록 등록 API

```http
POST /api/workouts
Content-Type: application/json
```

요청 예시:

```json
{
  "exerciseName": "벤치프레스",
  "weight": 60.5,
  "reps": 10,
  "sets": 3
}
```
