document.addEventListener('DOMContentLoaded', () => {
    // 1. Мобильді Мәзірді Басқару
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Мәзірді ашу/жабу
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Мәзір элементін басқан кезде жабу (мобильді режимде)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // 2. Брондау Формасын Валидациялау
    const bookingForm = document.getElementById('booking-form');
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phone-error');

    bookingForm.addEventListener('submit', (e) => {
        // Телефон нөмірін тексеру
        const phoneValue = phoneInput.value.trim();
        // Қарапайым тексеру: 7-ден 15-ке дейін цифр және + таңбасы болуы мүмкін
        const phonePattern = /^\+?[\d\s\(\)-]{7,15}$/; 

        if (!phonePattern.test(phoneValue)) {
            e.preventDefault(); // Форма жіберілмейді
            phoneError.textContent = 'Телефон нөмірі дұрыс форматта емес. Мысалы: +7 701 123 45 67';
            phoneError.style.display = 'block';
            phoneInput.focus();
        } else {
            phoneError.style.display = 'none';
            // Егер валидация сәтті өтсе, бұл жерде шынайы серверге жіберу логикасы болар еді.
            alert('Өтінім сәтті жіберілді! Біз сізбен жақын арада байланысамыз.');
        }
    });

    // Телефон форматын енгізген кезде қатені жасыру
    phoneInput.addEventListener('input', () => {
        if (phoneError.style.display === 'block') {
            phoneError.style.display = 'none';
        }
    });

    // 3. Фотогалерея функциясы - ТОЛ ИСТОРИЯ БАРЛЫҚ ОРЫНДАР
    const galleryItems = document.querySelectorAll('.gallery-item');
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalDetails = document.getElementById('modalDetails');
    const modalClose = document.querySelector('.modal-close');

    // Толық мәлімет барлық орындар үшін
    const galleryData = [
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad1%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%231a8b7a;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%230d6b5f;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad1)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%9A%D0%B5%D0%BD%D0%B4%D1%96%D1%80%D0%BB%D1%96%20%D0%A1%D0%B0%D0%BD%D0%B0%D1%82%D0%BE%D1%80%D0%B8%D0%B9%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A2%D0%B5%D2%A3%D1%96%D0%B7%20%D0%B6%D0%B0%D2%93%D0%B0%D0%BB%D0%B0%D1%83%D1%8B%3C/text%3E%3C/svg%3E',
            title: '🏥 Кендірлі Санаторий',
            description: 'Мәңгістау аймағының ең ірі оздоровительный орталығы',
            history: 'Кендірлі Санаторий - Мәңгістау аймағының теңіз жағалауында орналасқан современный емдік орталық. Орталық 2020 жылы салынып, ең сүрінді деңгейіндегі медициналық қызмет көрсетуде. Суы өндіктерінің тоз құрамы және өндіктері денсаулық пен сауықтыруға әсер ететін ерекше орта. Санаторийде 5 күндік емдік бағдарламалар ұйымдастырылады, оның құны 35 000 теңге/күн.',
            features: [
                '⭐ Заманауи іс-жабдықтар',
                '🏊 Бассейн және балшықпен емдеу',
                '💆 SPA орталығы',
                '🩺 Медициналық қолдау',
                '🍽️ Толыққанды тамақтану'
            ]
        },
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad2%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%23f4a460;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%23ff8c42;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad2)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%A8%D0%B5%D1%80%D2%9B%D0%B0%D0%BB%D0%B0%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A2%D0%B0%D0%B1%D0%B8%D2%93%D0%B0%D1%82%D1%82%D1%8B%D2%A3%20%D1%87%D1%83%D0%B4%D0%B0%3C/text%3E%3C/svg%3E',
            title: '⛰️ Шерқала',
            description: 'Табиғаттың бір ешеумесіне салыстырмалы керемет құрылымы',
            history: 'Шерқала - Мәңгістау аймағындағы ең ойлы тау құрылымдарының бірі. Бұл 100 метрден асық биіктігіндегі қызыл және сары түсті құм және тас табақатынан құралған тау. Табиғаттың шын шедевры - Шерқаланың өндіктері әр түлі бұлындарына ұқсайды. Туристер мына орынды геология бұрышынан зерттеу үшін келеді. Шерқала туристтік маршруттарындағы әрқайсы тұлап.',
            features: [
                '🏔️ Биіктігі 100+ метр',
                '🎨 Құм мен тастың керемет түстері',
                '📸 Фотосурет түсіру үшін ең жақсы орын',
                '🥾 Пешеходтік маршрут',
                '🌅 Күн батудың керемет көрінісі'
            ]
        },
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad3%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%236c5ce7;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%235f27cd;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad3)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%91%D0%B5%D0%BA%D0%B5%D1%82-%D0%90%D1%82%D0%B0%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A0%D1%83%D1%85%D0%B0%D0%BD%D0%B8%20%D0%BE%D1%80%D1%8B%D0%BD%3C/text%3E%3C/svg%3E',
            title: '🕌 Бекет-Ата',
            description: 'Ислам дүниесінің рухани және тарихи орталығы',
            history: 'Бекет-Ата - 14-15 ғасырда Орта Азиядағ іс-тағдыры болған батыр және ескі. Бекет-Ата пещераларында орналасқан пірлердің қабір және түрлі іс-жабдықтар сақталған. Құран сабақтарының орыны және мұсылмандарының паломничества орны. Орта Азиялық мәдениет мен ислам дәстүрінің маңызды құнды орындарының бірі.',
            features: [
                '🕌 Түрлі пещералар',
                '📚 Құран сабақтарының орны',
                '🛕 Паломничестве орны',
                '⛩️ Тарихи маңызы бар',
                '🙏 Рухани емес орын'
            ]
        },
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad4%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%2300b894;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%2300836b;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad4)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%A2%D0%BE%D1%80%D1%8B%D1%89%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A2%D0%B0%D1%80%D0%B8%D1%85%D0%B8%20%D0%BE%D1%80%D1%8B%D0%BD%3C/text%3E%3C/svg%3E',
            title: '📜 Торыщ',
            description: 'Қадимгі іздердің құмының қойнына ұя салған тарихи орын',
            history: 'Торыщ - Мәңгістау аймағындағы ежелгі сол дәуіртердің құмында жоғалмалы елді. Архайысты әйтсе, оқы қаталан III-IV ғасырларының іздері сақталған орын. Арабтар ұй болып, кейінен жалға алынды және соңында қойылды. Торыщ аймағын Болышоясыл пір compatriot меңіздеген. Тарихи шынайы әйттердің туралы тер апарарлығы науқас болды.',
            features: [
                '🏛️ Ежелгі құрылымдар',
                '🗺️ III-IV ғасырдың іздері',
                '⚔️ Тарихи соғыстар орындарын',
                '🔍 Архайяш барлығы',
                '📖 Мәдени ықпалы'
            ]
        },
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad5%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%23d63031;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%23a83016;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad5)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%91%D0%BE%D0%B7%D0%B6%D1%8B%D1%80%D0%B0%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A8%D0%B0%D1%82%D2%9B%D0%B0%D0%BB%3C/text%3E%3C/svg%3E',
            title: '🌊 Бозжыра',
            description: 'Мәңгістау аймағының ең сақты және керемет шатқалы',
            history: 'Бозжыра - Каспий теңізінің төбесінде орналасқан ерекше шатқал. Тау әріптес құм табақатындағы шатқал қара түке құм барлық жағын ақты құм асырса, түге "Зебра" өндіктерінен айтылады. Дәмпер бет теңіздің деңгейінен төмен 2-3 шақырым жерінде орналасқан. Табиғаттың ерекше жағалау құрылымы туристтерге әйел шарттарын беретін керемет орын.',
            features: [
                '🏜️ Шатқалдың ішінде',
                '⬇️ Теңіз деңгейінен төмен орналасқан',
                '🌈 "Зебра" өндіктері',
                '🧗 Шатқалда сәйлеу',
                '📸 Табиғаттың шін өндіктері'
            ]
        },
        {
            src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad6%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%232d98da;stop-opacity:1%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%231b4f72;stop-opacity:1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22300%22 fill=%22url(%23grad6)%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E%D0%91%D0%BE%D2%9B%D1%82%D1%8B%3C/text%3E%3Ctext x=%2250%25%22 y=%2265%25%22 font-size=%2214%22 fill=%22white%22 text-anchor=%22middle%22%3E%D0%A2%D0%B0%D2%A3%D2%9B%D0%B0%20%D1%82%D0%B0%D1%81%D1%82%D0%B0%D1%80%3C/text%3E%3C/svg%3E',
            title: '💎 Боқты',
            description: 'Таңқандырарлық табиғи құндықтарының сағанасы',
            history: 'Боқты - Мәңгістау аймағындағы "таңқалық тастардың" орны деп аталады. Қарабалы өзген ережеге байланысты, түсіндіргіш және құрылымдық мәндердің әйтсе іс-жабдығы арқасында ерекше геологиялық құрылымдарын құрайды. Ежелгі геология нормалары Мәңгістау аймағының жер қойнында ерекше сәндердің орындарын құрайды. Боқты аймағындағы орындар туристтік интерес тарту.',
            features: [
                '💎 Табиғи минерал құндықтары',
                '🪨 Ерекше геология',
                '📍 Мәңгістау аймағының өндіктері',
                '🔬 Ғылымдық зерттеулер',
                '🌟 Табиғаттың керемет тап'
            ]
        }
    ];

    // Галереяны ашу және толық мәлімет көрсету
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const data = galleryData[index];
            modalImage.src = data.src;
            modalTitle.textContent = data.title;
            modalDescription.textContent = data.description;
            
            // Толық мәлімет
            let detailsHTML = `<div class="modal-history"><p>${data.history}</p></div>`;
            detailsHTML += '<div class="modal-features"><h4>Ерекшеліктері:</h4><ul>';
            data.features.forEach(feature => {
                detailsHTML += `<li>${feature}</li>`;
            });
            detailsHTML += '</ul></div>';
            
            modalDetails.innerHTML = detailsHTML;
            imageModal.classList.add('active');
        });
    });

    // Модальды жабу
    modalClose.addEventListener('click', () => {
        imageModal.classList.remove('active');
    });

    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            imageModal.classList.remove('active');
        }
    });

    // Клавишка ESC шырағында закрыть модаль
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageModal.classList.contains('active')) {
            imageModal.classList.remove('active');
        }
    });

    // 4. Интерактивная Карта (Leaflet)
    const mapElement = document.getElementById('map');
    
    if (mapElement) {
        // Координаты Кендірлі (Туркменбашы)
        const kendirliCoords = [43.6562, 51.3577];
        
        // Инициализация карты
        const map = L.map('map').setView(kendirliCoords, 9);
        
        // Добавить слой карты
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
            tileSize: 256,
            zoomOffset: 0
        }).addTo(map);
        
        // Кастомный иконка маркера
        const customIcon = L.icon({
            iconUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath fill=%22%231a8b7a%22 d=%22M12 0C7.6 0 4 3.6 4 8c0 3.5 3.4 9.4 8 14.7 4.6-5.3 8-11.2 8-14.7 0-4.4-3.6-8-8-8z%22/%3E%3Ccircle cx=%2212%22 cy=%228%22 r=%224%22 fill=%22white%22/%3E%3C/svg%3E',
            iconSize: [40, 50],
            iconAnchor: [20, 50],
            popupAnchor: [0, -50]
        });
        
        // Добавить маркеры
        const locations = [
            { coords: [43.6562, 51.3577], title: 'Кендірлі Санаторий', description: 'Өздік шифалы орта' },
            { coords: [43.7097, 51.9228], title: 'Шерқала', description: 'Табиғаттың чудесі' },
            { coords: [43.5097, 51.6228], title: 'Бекет-Ата', description: 'Рухани орын' },
            { coords: [43.6097, 51.7228], title: 'Торыщ', description: 'Тарихи орын' },
            { coords: [43.45, 52.0], title: 'Бозжыра', description: 'Керемет шатқал' },
            { coords: [43.55, 52.15], title: 'Боқты', description: 'Таңқа тастар' }
        ];
        
        locations.forEach(location => {
            L.marker(location.coords, { icon: customIcon })
                .bindPopup(`<div style="text-align: center;"><strong>${location.title}</strong><br>${location.description}</div>`)
                .addTo(map);
        });
    }

    // 5. Плавное прокручивание к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Анимация при скроллинге
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .gallery-item, .procedure-card').forEach(el => {
        observer.observe(el);
    });

});