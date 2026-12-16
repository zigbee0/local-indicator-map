/* map.html 지표 이름 영어 표기 (merge_sido.csv / merge_sigungu.csv 열 이름 -> 영어).
 * 영어 모드에서만 쓰인다. CSV 는 건드리지 않는다. */
window.MAP_I18N_EN = {
    // 시도 (merge_sido.csv)
    "대선": "Presidential election turnout",
    "총선": "General election turnout",
    "지선": "Local election turnout",
    "인구수": "Population",
    "TFR": "Total fertility rate (TFR)",
    "노령화지수": "Ageing index",
    "순이동": "Net migration",
    "순이동률": "Net migration rate",
    "청년순이동률": "Youth net migration rate",
    "외국인인구비중": "Foreign population share",
    "초등학교_학교수": "Elementary schools",
    "초등학교_학생수": "Elementary school students",
    "초등학교학생비율": "Elementary students, share of population",
    "중학교_학교수": "Middle schools",
    "중학교_학생수": "Middle school students",
    "고등학교_학교수": "High schools",
    "고등학교_학생수": "High school students",
    "대학교_학생수": "University students",
    "대중교통접근성": "Public transport accessibility",
    "고용률": "Employment rate",
    "실업률": "Unemployment rate",
    "광역교통접근시간": "Access time to regional transport",
    "PIR": "Price-to-income ratio (PIR)",
    "인구 1만명당 1차의료기관 수": "Primary care clinics per 10,000 residents",
    "인구 1만명당 전문의 수": "Medical specialists per 10,000 residents",
    "1인당 도시지역 면적": "Urban area per capita",
    "인터넷 이용률": "Internet usage rate",
    "등록외국인 비율": "Registered foreign residents, share",
    "다문화가구 비율": "Multicultural households, share",
    "제조업 고용 비중": "Manufacturing share of employment",
    "서비스업 고용 비중": "Services share of employment",
    "도시화율": "Urbanization rate",
    // 시군구 (merge_sigungu.csv)
    "합계출산율": "Total fertility rate (TFR)",
    "광역교통시설 접근시간": "Access time to regional transport facilities",
    "도시지역 비율": "Urban area share"
};

// 지표 이름: 영어 모드면 위 표의 영어, 없거나 한국어 모드면 원래 이름
window.mapIndName = function (k) {
    return (window.GL && GL.isEn && window.MAP_I18N_EN[k]) || k;
};

// 시군구 이름: "수원시장안구" 처럼 붙은 이름은 "Suwon-si Jangan-gu" 로 나눠 옮긴다.
window.mapSigunguEn = function (name) {
    if (!window.GL || !GL.isEn || !name) return name;
    const m = String(name).match(/^(.+?시)(.+[구])$/);
    if (m && m[2].length >= 2) return GL.adminEn(m[1]) + " " + GL.adminEn(m[2]);
    return GL.adminEn(name);
};
