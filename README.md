# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제:** 테이블웨어 브랜드 소개 웹사이트
- **브랜드명:** 소담 (SODAM)
- **슬로건:** 소박한 아름다움을 담다.
- **타깃:** 정갈한 식탁과 기본에 충실한 디자인을 선호하는 20~40대 소비자

소담은 일상 속 소박한 아름다움을 추구하는 가상의 테이블웨어 브랜드이다. 화려한 장식보다 기본에 충실한 형태와 정갈한 색감을 중심으로 일상에서 오래 사용할 수 있는 테이블웨어를 소개한다.

## 2. 페이지 구성 (섹션 4개 이상)

### 2.1 공통 영역

| 영역 | 구성 |
|---|---|
| Header | 브랜드 로고, GNB, 다크모드 토글, 모바일 햄버거 메뉴 |
| Footer | 브랜드명, 저작권 |

두 페이지에 동일한 헤더와 푸터를 적용하며, 반응형 레이아웃과 페이지 간 이동을 지원한다.

### 2.2 메인 페이지 (index.html)

| 섹션 | 구성 |
|---|---|
| Hero | 브랜드 대표 이미지 및 슬로건 |
| Collection | 대표 테이블웨어 6종 슬라이더 및 제품 상세 모달 |
| About | 브랜드 스토리 및 철학 |
| On the Table | 테이블웨어 활용 이미지 갤러리 |
| Contact | 문의 페이지 이동 안내 |

### 2.3 문의하기 페이지 (contact.html)

| 영역 | 구성 |
|---|---|
| Contact Intro | 문의 페이지 제목 |
| Contact Form | 이름, 이메일, 문의 유형, 문의 내용 |
| Submit Button | 문의하기 버튼 및 입력값 검증 |
| Success Modal | 입력값 검증 통과 시 작성 완료 안내 |

### 2.4 디자인 방향

아이보리와 올리브 계열의 색상, 명조체 제목, 충분한 여백을 활용하여 따뜻하고 정갈한 분위기를 표현한다.

제품 슬라이더, 텍스트와 이미지의 좌우 배치, 비대칭 이미지 갤러리 등 섹션별로 다양한 레이아웃을 적용한다.

## 3. 사용할 라이브러리와 이유

**Swiper.js**

Collection 섹션에서 제품 이미지를 슬라이더 형태로 소개하기 위해 사용한다. 화면 크기에 따라 표시되는 제품 수를 조절할 수 있으며, 모바일 터치 및 스와이프 조작을 지원하여 반응형 웹사이트에 적합하다.

## 4. 필수 요건 배치 계획

| 필수 요건 | 적용 위치 및 구현 계획 |
|---|---|
| 반응형 | 두 페이지에 PC·태블릿·모바일 화면별 레이아웃을 적용하고, 모바일에서는 햄버거 메뉴로 전환한다. |
| 다크모드 | 두 페이지의 공통 헤더에 토글 버튼을 배치하고 CSS 변수를 활용하여 전체 색상을 전환한다. |
| 모달 | Collection의 제품 상세 모달과 문의하기 페이지의 성공 모달을 구현한다. |
| 폼 에러 확인 | 이름, 이메일, 문의 유형, 문의 내용을 필수 입력 항목으로 지정하고 이메일 형식 검사 및 오류 메시지를 적용한다. |
| 라이브러리 | Collection 섹션에 Swiper.js를 적용하여 제품 슬라이더를 구현한다. |

문의 양식은 실제 데이터를 전송하지 않으며, 입력값 검증을 통과하면 성공 모달을 표시한다.

---

# 코드 설명

## 1. JavaScript: 다크모드 토글 흐름

`index.html`과 `contact.html`의 헤더에 다크모드 버튼을 만들었다.

```html
<button type="button" class="theme-btn">다크모드</button>
```

`js/script.js`에서 `querySelector()`로 버튼과 body를 선택하고, `addEventListener()`로 버튼에 click 이벤트를 연결했다.

```javascript
const themeBtn = document.querySelector(".theme-btn");
const body = document.querySelector("body");

themeBtn.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeBtn.textContent = "라이트모드";
    } else {
        themeBtn.textContent = "다크모드";
    }
});
```

버튼을 누르면 익명 함수가 실행된다. `classList.toggle()`은 body에 `dark-mode` 클래스가 없으면 추가하고, 있으면 제거한다.

`classList.contains()`로 클래스가 있는지 확인한 뒤, 다크모드일 때는 버튼에 '라이트모드', 라이트모드일 때는 '다크모드'가 표시되도록 했다.

`css/style.css`에는 라이트모드와 다크모드에서 사용할 색상을 각각 변수로 지정했다.

```css
:root {
    --bg: #F8F6F0;
    --sub-bg: #EAE5DA;
    --accent: #727C65;
    --title: #34392F;
    --text: #252820;
    --border: #D6D1C6;
}

body.dark-mode {
    --bg: #22251F;
    --sub-bg: #2E332A;
    --accent: #ABB69B;
    --title: #F0EDE4;
    --text: #DCD9D0;
    --border: #777E70;
}
```

각 요소의 색상은 `var()`로 변수 값을 가져와 사용했다.

```css
background: var(--bg);
color: var(--text);
```

예를 들어 body에 `dark-mode` 클래스가 추가되면 배경색은 `#F8F6F0`에서 `#22251F`로, 글자색은 `#252820`에서 `#DCD9D0`으로 바뀐다. 클래스를 제거하면 다시 기존 색상으로 돌아간다.

CSS 변수를 사용했기 때문에 버튼을 누를 때마다 각 요소의 색상을 따로 바꿀 필요 없이 body의 클래스만 바꾸면 된다.


## 2. HTML + CSS: 반응형 영역 설명

메인 페이지의 Hero 영역은 화면 크기에 따라 텍스트와 이미지의 배치가 달라지도록 만들었다.

`index.html`에서 section 태그로 Hero 영역을 만들고, 그 안에 두 개의 div를 배치했다. `hero-text`에는 브랜드명과 슬로건을, `hero-img`에는 대표 이미지를 넣었다.

```html
<section class="hero" id="hero">
    <div class="hero-text">
        <p class="hero-name">SODAM</p>
        <h1>소박한 아름다움을 담다.</h1>
    </div>

    <div class="hero-img">
        <img src="images/hero.jpg" alt="자연광 아래 놓인 아이보리 식기">
    </div>
</section>
```

`css/style.css`에서 Grid를 사용해 텍스트와 이미지를 좌우로 배치했다.

```css
.hero {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    align-items: center;
    gap: 48px;
    padding: 40px 5%;
}

.hero h1 {
    font-size: 48px;
    line-height: 1.5;
    margin-bottom: 24px;
}

.hero-img img {
    width: 100%;
}
```

`grid-template-columns`를 `1fr 1.4fr`로 지정하여 텍스트보다 이미지가 더 넓은 영역을 차지하도록 했다. `align-items: center`로 두 영역을 세로 중앙에 정렬하고, `gap`으로 두 영역 사이에 48px의 간격을 주었다.

화면 너비가 1439px 이하일 때는 다음 미디어쿼리가 적용된다.

```css
@media (max-width: 1439px) {
    .hero h1 {
        font-size: 36px;
    }
}
```

텍스트와 이미지의 좌우 배치는 그대로 유지하고, 화면이 좁아지는 만큼 제목의 크기를 48px에서 36px로 줄였다.

화면 너비가 767px 이하일 때는 다음과 같이 변경된다.

```css
@media (max-width: 767px) {
    .hero {
        grid-template-columns: 1fr;
        gap: 32px;
        padding: 32px 5%;
    }

    .hero h1 {
        font-size: 30px;
    }

    .hero-text {
        text-align: center;
    }
}
```

모바일에서는 화면의 가로 너비가 좁기 때문에 `grid-template-columns`를 `1fr`로 변경하여 텍스트는 위에, 이미지는 아래에 배치되도록 했다.

`gap`은 48px에서 32px로 줄이고, `padding`의 상하 여백도 40px에서 32px로 줄였다. 좌우 여백은 기존과 동일하게 5%를 유지했다.

제목의 크기는 30px로 줄였으며, 이미지 위에 놓인 텍스트가 자연스럽게 보이도록 `text-align: center`를 적용했다.

따라서 PC와 태블릿에서는 텍스트와 이미지가 좌우로 배치되고, 모바일에서는 위아래로 배치된다.