const booths = [
  {
    "name": "바삭치킨",
    "code": "F01",
    "x": 28.185,
    "y": 44.28,
    "wait": 12
  },
  {
    "name": "피크닉 한식",
    "code": "F02",
    "x": 30.419,
    "y": 43.35,
    "wait": 8
  },
  {
    "name": "꼬치마당",
    "code": "F03",
    "x": 32.653,
    "y": 42.686,
    "wait": 15
  },
  {
    "name": "철판키친",
    "code": "F04",
    "x": 34.887,
    "y": 42.288,
    "wait": 20
  },
  {
    "name": "스낵하우스",
    "code": "F05",
    "x": 37.121,
    "y": 42.155,
    "wait": 10
  },
  {
    "name": "새우상회",
    "code": "F06",
    "x": 39.355,
    "y": 42.288,
    "wait": 14
  },
  {
    "name": "피크닉 그릴",
    "code": "F07",
    "x": 41.589,
    "y": 42.686,
    "wait": 18
  },
  {
    "name": "쿨링바",
    "code": "F08",
    "x": 43.823,
    "y": 43.35,
    "wait": 5
  },
  {
    "name": "스위트컵",
    "code": "F09",
    "x": 46.057,
    "y": 44.28,
    "wait": 7
  },
  {
    "name": "와플스탠드",
    "code": "F10",
    "x": 48.291,
    "y": 45.476,
    "wait": 9
  }
];
const menus = [
  {
    "name": "왕새우튀김",
    "alias": "왕새우튀김",
    "cat": "식사·안주",
    "g": 5,
    "img": "assets/food-33.webp"
  },
  {
    "name": "수제버거", "keyword": "수제 치즈버거",
    "alias": "수제버거",
    "cat": "식사·안주",
    "g": 6,
    "img": "assets/food-26.webp"
  },
  {
    "name": "전구 에이드",
    "alias": "전구",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-34.webp"
  },
  {
    "name": "보쌈 쌈세트",
    "alias": "보쌈",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-21.webp"
  },
  {
    "name": "30cm 초코바닐라 콘",
    "alias": "30cm아이스크림",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-00.webp"
  },
  {
    "name": "치즈소스 감자볼",
    "alias": "감자도리",
    "cat": "분식·꼬치",
    "g": 2,
    "img": "assets/food-01.webp"
  },
  {
    "name": "감자 모짜 핫도그",
    "alias": "감자모짜핫도그",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-02.webp"
  },
  {
    "name": "계란빵", "keyword": "노릇한 계란빵",
    "alias": "계란빵",
    "cat": "디저트·음료",
    "g": 9,
    "img": "assets/food-03.webp"
  },
  {
    "name": "고구마 맛탕",
    "alias": "고구마맛탕",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-04.webp"
  },
  {
    "name": "피자", "keyword": "페퍼로니 피자",
    "alias": "고피자",
    "cat": "식사·안주",
    "g": 6,
    "img": "assets/food-05.webp"
  },
  {
    "name": "골뱅이무침과 소면",
    "alias": "골벵이소면",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-06.webp"
  },
  {
    "name": "닭강정", "keyword": "한입 컵닭강정",
    "alias": "굿닭강정",
    "cat": "치킨·강정",
    "g": 0,
    "img": "assets/food-07.webp"
  },
  {
    "name": "꽈배기", "keyword": "설탕 꽈배기",
    "alias": "꽈배기",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-08.webp"
  },
  {
    "name": "슬러쉬", "keyword": "달달 과일 슬러쉬",
    "alias": "달달슬러쉬",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-09.webp"
  },
  {
    "name": "매콤 직화 닭발",
    "alias": "닭발",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-10.webp"
  },
  {
    "name": "바삭치킨",
    "alias": "당당치킨",
    "cat": "치킨·강정",
    "g": 0,
    "img": "assets/food-11.webp"
  },
  {
    "name": "철판 스테이크",
    "alias": "데판야끼온마이맥",
    "cat": "식사·안주",
    "g": 3,
    "img": "assets/food-12.webp"
  },
  {
    "name": "도토리묵사발",
    "alias": "도토리묵사발",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-13.webp"
  },
  {
    "name": "라면", "keyword": "달걀 라면",
    "alias": "라면",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-14.webp"
  },
  {
    "name": "레몬에이드",
    "alias": "레모네이드",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-15.webp"
  },
  {
    "name": "레몬크림 새우",
    "alias": "레몬크림새우",
    "cat": "식사·안주",
    "g": 5,
    "img": "assets/food-16.webp"
  },
  {
    "name": "모둠 마라꼬치",
    "alias": "마라꼬치",
    "cat": "분식·꼬치",
    "g": 2,
    "img": "assets/food-17.webp"
  },
  {
    "name": "마라샹궈",
    "alias": "마라샹궈",
    "cat": "식사·안주",
    "g": 3,
    "img": "assets/food-18.webp"
  },
  {
    "name": "매콤 떡볶이",
    "alias": "매콤떡볶이",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-19.webp"
  },
  {
    "name": "모둠전 한 접시",
    "alias": "모둠전",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-20.webp"
  },
  {
    "name": "치즈시즈닝 치킨",
    "alias": "뿌링콤보",
    "cat": "치킨·강정",
    "g": 0,
    "img": "assets/food-22.webp"
  },
  {
    "name": "왕소시지 꼬치",
    "alias": "소세지",
    "cat": "분식·꼬치",
    "g": 2,
    "img": "assets/food-23.webp"
  },
  {
    "name": "솜사탕", "keyword": "분홍 솜사탕",
    "alias": "솜사탕",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-24.webp"
  },
  {
    "name": "수박주스", "keyword": "시원한 수박주스",
    "alias": "수박주스",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-25.webp"
  },
  {
    "name": "미국식 핫도그", "keyword": "클래식 핫도그",
    "alias": "야미핫도그",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-27.webp"
  },
  {
    "name": "어묵꼬치",
    "alias": "오뎅꼬치",
    "cat": "분식·꼬치",
    "g": 2,
    "img": "assets/food-28.webp"
  },
  {
    "name": "오코노미야끼",
    "alias": "오코노미야끼",
    "cat": "식사·안주",
    "g": 3,
    "img": "assets/food-29.webp"
  },
  {
    "name": "와플", "keyword": "골든 와플",
    "alias": "와플",
    "cat": "디저트·음료",
    "g": 9,
    "img": "assets/food-30.webp"
  },
  {
    "name": "딸기바나나 와플",
    "alias": "와플바나나",
    "cat": "디저트·음료",
    "g": 9,
    "img": "assets/food-31.webp"
  },
  {
    "name": "컵 스틱와플",
    "alias": "와플아이스크림",
    "cat": "디저트·음료",
    "g": 9,
    "img": "assets/food-32.webp"
  },
  {
    "name": "족발 쌈세트",
    "alias": "족발",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-35.webp"
  },
  {
    "name": "짜파구리",
    "alias": "짜파구리",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-36.webp"
  },
  {
    "name": "찹쌀도너츠",
    "alias": "찹쌀도너츠",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-37.webp"
  },
  {
    "name": "컵 미니 츄러스",
    "alias": "츄러스",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-38.webp"
  },
  {
    "name": "스트리트 타코",
    "alias": "카나타코",
    "cat": "식사·안주",
    "g": 6,
    "img": "assets/food-39.webp"
  },
  {
    "name": "스테이크 컵밥",
    "alias": "컵밥",
    "cat": "식사·안주",
    "g": 1,
    "img": "assets/food-40.webp"
  },
  {
    "name": "투톤 쿠키컵",
    "alias": "쿠키아이스크림",
    "cat": "디저트·음료",
    "g": 7,
    "img": "assets/food-41.webp"
  },
  {
    "name": "크레페", "keyword": "딸기 크레페",
    "alias": "크레페",
    "cat": "디저트·음료",
    "g": 9,
    "img": "assets/food-42.webp"
  },
  {
    "name": "새우 크림볼",
    "alias": "크림새우볼",
    "cat": "식사·안주",
    "g": 5,
    "img": "assets/food-43.webp"
  },
  {
    "name": "타코야끼",
    "alias": "타코야끼플러스",
    "cat": "식사·안주",
    "g": 3,
    "img": "assets/food-44.webp"
  },
  {
    "name": "탕후루", "keyword": "딸기 탕후루",
    "alias": "탕후루",
    "cat": "디저트·음료",
    "g": 8,
    "img": "assets/food-45.webp"
  },
  {
    "name": "만두", "keyword": "통통 찐만두",
    "alias": "통통만두",
    "cat": "분식·꼬치",
    "g": 4,
    "img": "assets/food-46.webp"
  },
  {
    "name": "한통치킨",
    "alias": "한통치킨",
    "cat": "치킨·강정",
    "g": 0,
    "img": "assets/food-47.webp"
  }
];
const brands = [
  {
    "name": "대천브루어리",
    "img": "assets/brand-0.webp"
  },
  {
    "name": "더랜치",
    "img": "assets/brand-1.webp"
  },
  {
    "name": "더테이블",
    "img": "assets/brand-2.webp"
  },
  {
    "name": "라인도이치",
    "img": "assets/brand-3.webp"
  },
  {
    "name": "바네하임",
    "img": "assets/brand-4.webp"
  },
  {
    "name": "버블케미스트리",
    "img": "assets/brand-5.webp"
  },
  {
    "name": "부족한녀석들",
    "img": "assets/brand-6.webp"
  },
  {
    "name": "아트몬스터",
    "img": "assets/brand-7.webp"
  },
  {
    "name": "안동맥주",
    "img": "assets/brand-8.webp"
  },
  {
    "name": "앰비션",
    "img": "assets/brand-9.webp"
  },
  {
    "name": "오비 레몬사와",
    "img": "assets/brand-10.png"
  },
  {
    "name": "인천맥주",
    "img": "assets/brand-11.webp"
  },
  {
    "name": "칭따오",
    "img": "assets/brand-12.webp"
  },
  {
    "name": "카스",
    "img": "assets/brand-13.webp"
  },
  {
    "name": "칼스버그",
    "img": "assets/brand-14.png"
  },
  {
    "name": "켈리",
    "img": "assets/brand-15.webp"
  },
  {
    "name": "코젤",
    "img": "assets/brand-16.png"
  },
  {
    "name": "크래프트루트",
    "img": "assets/brand-17.webp"
  },
  {
    "name": "테라",
    "img": "assets/brand-18.webp"
  },
  {
    "name": "하이네켄",
    "img": "assets/brand-19.png"
  },
  {
    "name": "한국수제맥주협회",
    "img": "assets/brand-20.png"
  },
  {
    "name": "해적 브루잉",
    "img": "assets/brand-21.webp"
  },
  {
    "name": "호가든",
    "img": "assets/brand-22.webp"
  },
  {
    "name": "화수",
    "img": "assets/brand-23.webp"
  },
  {
    "name": "히든트랙",
    "img": "assets/brand-24.webp"
  }
];