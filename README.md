# service-a

Order intake API. `POST /orders` takes the client's order as XML and returns it as JSON.

Non-OnCall의 취약 의존성 탐지와 패치 검증에 쓰는 주문 XML 처리 서비스입니다. `package-lock.json`은 기준 환경의 의존성을 `fast-xml-parser@3.21.1`로 고정합니다. 대응할 공지는 GHSA-x3cc-x39p-42qx(CVE-2023-26920)입니다. [GitHub 보안 공지](https://github.com/advisories/GHSA-x3cc-x39p-42qx)

## 기준 동작 확인

Node.js 24 이상으로 설치하고 테스트합니다. 테스트는 정상 주문 파싱, 잘못된 XML 거절, 숫자형 설정 읽기를 확인합니다. 수정 후에도 같은 테스트로 기존 동작을 확인할 수 있습니다.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

## 의존성 목록 생성

아래 명령은 lockfile로부터 CycloneDX 형식의 SBOM을 생성합니다. `fast-xml-parser`의 설치 버전을 대조할 때 사용합니다.

```sh
mkdir -p artifacts
npm sbom --sbom-format cyclonedx --package-lock-only > artifacts/service-a.cdx.json
```

Non-OnCall의 이미지 제출 API에는 실제 컨테이너 이미지 다이제스트로 생성한 SBOM을 사용합니다. `Dockerfile`은 배포 관측 시연용으로 프로세스를 계속 실행하며 HTTP 포트를 열지 않습니다. GitHub에서 사용할 때 필수 검사 이름은 `service-a-test`입니다.
