// Каталог топонимов села Халбаакы
const rawPlaces = [
    ["Эбэ", "Вокруг села Халбаакы (1)", "", ""],
    ["Титиик", "Вокруг села Халбаакы (1)", "Повседневные события", "Место летнего доения коров (сайыҥҥы сүөһү ыыр сир)"],
    ["Үс үөс", "Вокруг села Халбаакы (1)", "Характеризующие", "Трехпроточное"],
    ["Ходуһалаах", "Вокруг села Халбаакы (1)", "аффикс-лаах", "Покосное место"],
    ["Быһыттаах", "Вокруг села Халбаакы (1)", "аффикс-лаах", "Имеющий плотину (для ловли карасей)"],
    ["Сыралта", "Вокруг села Халбаакы (1)", "", ""],
    ["Арҕаа Сыралта", "Вокруг села Халбаакы (1)", "", ""],
    ["Баллай", "Вокруг села Халбаакы (1)", "", ""],
    ["От көлүйэ", "Вокруг села Халбаакы (1)", "", ""],
    ["Кур оттоох", "Вокруг села Халбаакы (1)", "", ""],
    ["Сылгылыыр", "Вокруг села Халбаакы (1)", "", ""],
    ["Нуучча күөлэ", "Вокруг села Халбаакы (1)", "антропонимы", "Местность, где жил русский"],
    ["Илин эбэ", "Вокруг села Халбаакы (1)", "", ""],
    ["Оҕуччук", "Вокруг села Халбаакы (1)", "", ""],
    ["Биэ өлбүт", "Вокруг села Халбаакы (1)", "", ""],
    ["Күбэ", "Вокруг села Халбаакы (1)", "Характеризующие", "Глубокая прибрежно-подгорная долина"],
    ["Алаас күөлэ", "Вокруг села Халбаакы (1)", "Заметный признак обьекта", "Луг и поле, окруженное лесом"],
    ["Хомустаах", "Вокруг села Халбаакы (1)", "аффикс-лаах", "Место, где растет камыш (тростник)"],
    ["Нам", "Вокруг села Халбаакы (1)", "", ""],
    ["Куртах", "Вокруг села Халбаакы (1)", "", ""],
    ["Уйбаан өтөҕө", "Вокруг села Халбаакы (1)", "антропонимы", "Место, где жил по имени Уйбаан"],
    ["Атырыкаан", "Северо-западная часть (2)", "Эвенкийское происхождение", "По-эвенкийски \"старая женщина\" (Эмээхсин)"],
    ["Тыымпы", "Северо-западная часть (2)", "Характеризующие", "Озеро в лесу с очень узкой береговой полосой или без нее"],
    ["Баҕаһыҥда", "Северо-западная часть (2)", "Эвенкийское происхождение", "\"Туос тыылаах\" (с берстяной подстилкой)"],
    ["Үүрэкээн", "Северо-западная часть (2)", "", ""],["Өбүгэ", "Северо-западная часть (2)", "Характеризующие", "Местность принадлежит предкам, потомственное владение"],
    ["Ньөөкүйэ", "Северо-западная часть (2)", "", ""],
    ["Андыҥда", "Северо-западная часть (2)", "аффикс-лаах", "Озеро, где останавливаются турпаны (анды)"],
    ["Атамай", "Северо-западная часть (2)", "", ""],
    ["Тэҥэлилээх", "Северо-западная часть (2)", "аффикс-лаах", "Озеро, где много язя (тэҥэли)"],
    ["Андыҥда сордоҥнооҕо", "Северо-западная часть (2)", "аффикс-лаах", "Озеро с турпанами и щуками"],
    ["Муҥурдаах", "Северо-западная часть (2)", "", ""],
    ["Дабыдах", "Северо-западная часть (2)", "", ""],
    ["Дьаам Бээриҥдэтэ", "Северо-западная часть (2)", "", ""],
    ["Арҕаа Сордоҥнооҕо", "Северо-западная часть (2)", "аффикс-лаах", "Озеро со щуками (сордоҥ)"],
    ["Айаан", "Северо-западная часть (2)", "", ""],
    ["Саһаабыт (Сүлүгэс)", "Северо-западная часть (2)", "Повседневные события", "Место где проводят весну"],
    ["Кыстык", "Северо-западная часть (2)", "", ""],
    ["Добун", "Северо-западная часть (2)", "Эвенкийское происхождение", "По эвенкийски \"Протока\""],
    ["Оһоҕос", "Северо-западная часть (2)", "", ""],
    ["Атырдьах", "Северо-западная часть (2)", "Характеризующие", "Якутские вилы для стогования сена"],
    ["Бүөр күөл", "Северо-западная часть (2)", "", ""],
    ["Лаҥха", "Северо-западная часть (2)", "Характеризующие", "Место со старой нескошенной травой, которая не выжжена"],
    ["Сымалаах", "Северо-западная часть (2)", "", ""],
    ["Элиэ уйалаах", "Северо-западная часть (2)", "аффикс-лаах", "Озеро с гнёздами (уйалаах)"],
    ["Чайдаах", "Северо-западная часть (2)", "аффикс-лаах", "Түгэҕэ кытаанах күөл (озеро с твёрдым дном)"],
    ["Оччугуй Үҥкүр", "Восточная часть (3)", "Характеризующие", "Место с крутыми обрывистыми берегами (малый обрыв)"],
    ["Улахан Үҥкүр", "Восточная часть (3)", "Характеризующие", "Место с крутыми обрывистыми берегами (малый обрыв)"],
    ["Сууртаах", "Восточная часть (3)", "", ""],
    ["Куорумат", "Восточная часть (3)", "", ""],["Билээкээн", "Восточная часть (3)", "", ""],
    ["Бүтэйдээх", "Восточная часть (3)", "", ""],
    ["Күөрэ", "Восточная часть (3)", "антропонимы", "Место, где жил человек по имени Күөрэ"],
    ["Муоһааны", "Восточная часть (3)", "Эвенкийское происхождение", "Озеро, имеющее лесистый остров посередине"],
    ["Ойбон (Күбээйи) (прорубь)", "Восточная часть (3)", "Повседневные события", "Прорубь, водопой для скота"],
    ["Бэс атах (сосновка)", "Восточная часть (3)", "", ""],
    ["Иэрэ күөлэ (изогнутый)", "Восточная часть (3)", "Повседневные события", "Место где ставят плотину (изогнутое)"],
    ["Бочууҥка (Бочонки)", "Восточная часть (3)", "", ""],
    ["Чүөмпэ", "Восточная часть (3)", "Характеризующие", "Особая глубина рек, озер, речек"],
    ["Хатыыстыыр (осетровый)", "Восточная часть (3)", "аффикс-лаах", "Озеро, где ловят осетра (хатыыс)"],
    ["Алыһардаах", "Восточная часть (3)", "аффикс-лаах", "Озеро с рыбой алыһар"],
    ["Ураһалаах", "Восточная часть (3)", "аффикс-лаах", "Место, где стояла ураса"],
    ["Хатыҥнаах", "Восточная часть (3)", "аффикс-лаах", "Березовая роща"],
    ["Титииктээх", "Восточная часть (3)", "аффикс-лаах", "Место, где летом доят коров"],
    ["Ньычаалаах", "Восточная часть (3)", "аффикс-лаах", "Озеро, где водятся мелкие рыбы"],
    ["Сордоҥноох", "Восточная часть (3)", "аффикс-лаах", "Озеро, где много щук (сордон)"],
    ["Абааһылаах", "Восточная часть (3)", "аффикс-лаах", "Нечистое место (абааһы)"],
    ["Күөнэхтээх", "Восточная часть (3)", "аффикс-лаах", "Голянь (күөнэх)"],
    ["Улахан саҕалаах", "Восточная часть (3)", "аффикс-лаах", "Большая граница (саҕа)"],
    ["Кулуһуннаах", "Восточная часть (3)", "аффикс-лаах", "Озеро, где растет кулуһун (трава)"],
    ["Мундулуур", "Восточная часть (3)", "аффикс-лаах", "Озеро, где ловят мундушек"],
    ["Тойон хонуу", "Восточная часть (3)", "Характеризующие", "Широкая равнина"],
    ["Бөргөмдө", "Восточная часть (3)", "Характеризующие", "Илин сытар эбэ"],
    ["Бурулгун", "Западная часть (4)", "антропонимы", "Место, где жил человек по имени Бурулгун"],
    ["Улахан соболоох", "Западная часть (4)", "", ""]
];

const places = rawPlaces.map(([name, location, classification, meaning]) => ({
    name,
    type: "Озеро",
    location,
    classification,
    meaning,
    source: "М.С. Иванов-Багдарыын Сүлбэ"
}));

const cards = document.getElementById("cards");
const search = document.getElementById("search");

 function showPlaces(list) {
    cards.innerHTML = "";

    const groups = new Map();

    list.forEach(place => {
        const location = place.location || "Другие объекты";

        if (!groups.has(location)) {
            groups.set(location, []);
        }

        groups.get(location).push(place);
    });

    groups.forEach((places, location) => {
        const heading = document.createElement("h2");
        heading.className = "territory-title";
        heading.textContent = location;

        cards.appendChild(heading);

        places.forEach(place => {
            const card = document.createElement("article");
            card.className = "card";
            card.style.cursor = "pointer";

            const title = document.createElement("h3");
            title.textContent = place.name;

            card.appendChild(title);

            card.addEventListener("click", () => {
    openPlaceDetails(place);
});

            cards.appendChild(card);
        });
    });

    if (list.length === 0) {
        cards.textContent = "Ничего не найдено.";
    }
}
const placeImages = {
    // Старые фотографии
    "Чайдаах": "images/halbaaky-1.jpg.jfif",
    "Тыымпы": "images/halbaaky-2.jpg.jfif",
    "Сыралта": "images/halbaaky-3.jpg.jfif",
    "Сымалаах": "images/halbaaky-4.jpg.jfif",
    "Элиэ уйалаах": "images/halbaaky-5.jpg.jfif",
    "Атырыкаан": "images/halbaaky-6.jpg.jfif",
    "Эбэ": "images/halbaaky-7.jpg.jfif",
    "Куртах": "images/halbaaky-7.jpg.jfif",
    "Өбүгэ": "images/halbaaky-8.jpg.jfif",
    "Муоһааны": "images/halbaaky-9.jpg.jfif",

    // Новые фотографии
    "Титиик": "images/titiik.jpg.jfif.jpg",
    "Үс үөс": "images/us_uos.jpg",
    "Ходуһалаах": "images/hoduhalaah.jpg",
    "Быһыттаах": "images/byhyttaah.jpg",
    "Арҕаа Сыралта": "images/argaa_syralta.jpg",
    "Баллай": "images/ballay.jpg",
    "От көлүйэ": "images/ot_kulue.jpg",
    "Кур оттоох": "images/kur_ottooh.jpg",
    "Сылгылыыр": "images/sylgylyyr.jpg",
    "Нуучча күөлэ": "images/nuuchcha_kuole.jpg",
    "Илин эбэ": "images/ilin_ebe.jpg",
    "Оҕуччук": "images/oguchchuk.jpg",
    "Биэ өлбүт": "images/bie_olbut.jpg",
    "Күбэ": "images/kube.jpg",
    "Алаас күөлэ": "images/alaas_kuole.jpg",
    "Хомустаах": "images/homustaah.jpg",
    "Нам": "images/nam.jpg",
    "Уйбаан өтөҕө": "images/uybaan_otogo.jpg",
    "Баҕаһыҥда": "images/bagahynda.jpg",
    "Үүрэкээн": "images/uurekeen.jpg",
    "Ньөөкүйэ": "images/nookuye.jpg",
    "Андыҥда": "images/andyngda.jpg",
    "Атамай": "images/atamay.jpg",
    "Тэҥэлилээх": "images/tengelileeh.jpg",
    "Андыҥда сордоҥнооҕо": "images/andyngda_sordongnoogho.jpg",
    "Муҥурдаах": "images/mungurdaah.jpg",
    "Дабыдах": "images/dabydah.jpg",
    "Дьаам Бээриҥдэтэ": "images/djaam_beeringdete.jpg",
    "Арҕаа Сордоҥнооҕо": "images/argaa_sordongnoogho.jpg",
    "Айаан": "images/ayaan.jpg",
    "Саһаабыт (Сүлүгэс)": "images/sahaabyt_suluges.jpg",
    "Кыстык": "images/kystyk.jpg",
    "Добун": "images/dobun.jpg"
};
function openPlaceDetails(place) {
    const catalog = document.getElementById("catalog");
    const detail = document.getElementById("detail");
    const detailTitle = document.getElementById("detail-title");
    const detailBody = document.getElementById("detail-body");

    detailTitle.textContent = place.name;
    detailBody.innerHTML = "";
const imagePath = placeImages[place.name];

if (imagePath) {
    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = place.name;
    image.className = "place-detail-image";
    detailBody.appendChild(image);
}
   const fields = [
    ["Местоположение", place.location],
    ["Классификация", place.classification],
    ["Источник", place.source]
];
    fields.forEach(([label, value]) => {
        if (!value) return;

        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";
        p.appendChild(strong);
        p.appendChild(document.createTextNode(value));

        detailBody.appendChild(p);
    });
// Добавляем исторические сведения о топониме
const historyText = placeHistories[place.name];

if (historyText) {
    const historySection = document.createElement("section");
    historySection.className = "history-detail";

    const historyHeading = document.createElement("h3");
    historyHeading.textContent = "Исторические сведения";

    const historyParagraph = document.createElement("p");
    historyParagraph.textContent = historyText.trim();

    historySection.appendChild(historyHeading);
    historySection.appendChild(historyParagraph);

    detailBody.appendChild(historySection);
}
    catalog.hidden = true;
    detail.hidden = false;

    window.scrollTo(0, 0);
}

document.getElementById("detail-back").addEventListener("click", () => {
    document.getElementById("detail").hidden = true;
    document.getElementById("catalog").hidden = false;

    window.scrollTo(0, 0);
});

const filter = document.getElementById("filter");
const count = document.getElementById("count");

function updateCatalog() {
    const query = search.value.trim().toLocaleLowerCase("ru");
    const selectedLocation = filter.value;

    const filtered = places.filter(place => {
        const text = Object.values(place)
            .join(" ")
            .toLocaleLowerCase("ru");

        const matchesSearch = text.includes(query);

        const matchesLocation = !selectedLocation ||
            place.location === selectedLocation;

        return matchesSearch && matchesLocation;
    });

    showPlaces(filtered);

    count.textContent = "Найдено объектов: " + filtered.length;
}

search.addEventListener("input", updateCatalog);
filter.addEventListener("change", updateCatalog);

updateCatalog();