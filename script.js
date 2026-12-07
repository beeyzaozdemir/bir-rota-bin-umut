// Gönüllülük alanlarının illüstrasyonları

const roleIllustrations = [

    // Taşıma
    `<rect x="8" y="20" width="48" height="36" rx="2" fill="#BD653B"/>
    <path d="M56 32 H73 L87 46 V57 H56Z" fill="#DAAD83"/>
    <path d="M64 35 H72 L81 45 H64Z" fill="#F3F0E7"/>
    <circle cx="24" cy="59" r="8" fill="#192E38"/>
    <circle cx="74" cy="59" r="8" fill="#192E38"/>
    <path d="M20 31 H44 M20 39 H36" stroke="#F3F0E7"/>`,

    // Depo
    `<path d="M10 37 L34 27 L58 37 L34 47Z" fill="#D9B58F"/>
    <path d="M10 37 V62 L34 72 V47Z" fill="#BA7951"/>
    <path d="M34 47 L58 37 V62 L34 72Z" fill="#D4A776"/>
    <path d="M38 12 L59 4 L82 13 L60 22Z" fill="#E6CAA7"/>
    <path d="M38 12 V36 L60 45 V22Z" fill="#C69164"/>
    <path d="M60 22 L82 13 V36 L60 45Z" fill="#B65A32"/>`,

    // Dağıtım
    `<rect x="29" y="15" width="42" height="40" fill="#D2A16C"/>
    <path d="M50 15 V55" stroke="#F3F0E7" stroke-width="7"/>
    <path d="M8 53 L24 42 L38 54 H54 Q60 60 48 65 H27 L15 72Z" fill="#B65A32"/>
    <path d="M92 43 L76 38 L64 50 L54 56 L71 64 L87 60Z" fill="#DAB58D"/>`,

    // Saha
    `<path d="M33 15 L45 23 H55 L67 15 L86 32 L74 46 L68 40 V69 H32 V40 L26 46 L14 32Z" fill="#B65A32"/>
    <path d="M33 17 L43 69 M67 17 L57 69" stroke="#F3F0E7" stroke-width="6"/>
    <path d="M32 51 H68" stroke="#F3F0E7" stroke-width="6"/>
    <path d="M50 24 V69" fill="none"/>`,

    // İletişim
    `<rect x="29" y="27" width="35" height="43" rx="4" fill="#192E38"/>
    <rect x="35" y="34" width="23" height="12" rx="2" fill="#D9B58F"/>
    <path d="M35 53 H58 M35 59 H58 M57 27 V7" stroke="#B65A32" stroke-width="3"/>
    <path d="M69 13 Q82 23 69 33 M78 5 Q99 23 78 41" stroke="#B65A32" fill="none"/>`

];
// ==========================================
// 1. GÖNÜLLÜLÜK ALANLARI VE ÖZEL SORULAR
// ==========================================

const questionOptions = {
    'Ehliyetiniz var mı?': ['Evet', 'Hayır'],

    'Araç türünüz nedir?': [
        'Otomobil',
        'Minibüs',
        'Kamyonet',
        'Kamyon',
        'Motosiklet',
        'Aracım yok',
        'Diğer'
    ],

    'Depo deneyiminiz var mı?': ['Evet', 'Hayır'],

    'Stok takibi yapabilir misiniz?': [
        'Evet',
        'Hayır',
        'Eğitim alabilirim'
    ],

    'Dağıtım deneyiminiz var mı?': ['Evet', 'Hayır'],

    'Afet eğitiminiz var mı?': ['Evet', 'Hayır'],

    'İlk yardım sertifikanız var mı?': ['Evet', 'Hayır'],

    'Koordinasyon deneyiminiz var mı?': ['Evet', 'Hayır'],

    'Uzaktan destek verebilir misiniz?': ['Evet', 'Hayır']
};
const roles = [
    [
        'Taşıma',
        'Yardım malzemelerinin sevkiyatına destek ol.',
        [
            'Ehliyetiniz var mı?',
            'Araç türünüz nedir?',
            'Hangi bölgelerde görev alabilirsiniz?'
        ]
    ],

    [
        'Depo',
        'Malzemeleri sınıflandır, paketle ve stokla.',
        [
            'Depo deneyiminiz var mı?',
            'Stok takibi yapabilir misiniz?'
        ]
    ],

    [
        'Dağıtım',
        'Yardımların ihtiyaç noktalarına ulaşmasına destek ol.',
        [
            'Hangi bölgelerde görev alabilirsiniz?',
            'Dağıtım deneyiminiz var mı?'
        ]
    ],

    [
        'Saha',
        'Eğitim ve yetkinliğine uygun saha desteği sağla.',
        [
            'Afet eğitiminiz var mı?',
            'İlk yardım sertifikanız var mı?'
        ]
    ],

    [
        'İletişim',
        'Bilgi akışına ve ekip koordinasyonuna katkı sağla.',
        [
            'Koordinasyon deneyiminiz var mı?',
            'Uzaktan destek verebilir misiniz?'
        ]
    ]
];


    

// ==========================================
// 2. HTML ELEMANLARINI SEÇME
// ==========================================

const list = document.querySelector('#role-list');

const dialog = document.querySelector('#application');

const form = document.querySelector('#volunteer-form');

const result = document.querySelector('#result');


// ==========================================
// 3. GÖNÜLLÜLÜK ALANLARINI OLUŞTURMA
// ==========================================

roles.forEach(([name, description, questions], i) => {

    const button = document.createElement('button');

    button.className = 'role role-enhanced';

    button.type = 'button';

    button.innerHTML = `
    <span class="num">
        0${i + 1} /
    </span>

    <strong class="role-heading">

        <svg class="role-illustration"
             viewBox="0 0 100 80"
             aria-hidden="true">

            <g stroke="#192E38"
               stroke-width="2"
               stroke-linecap="round"
               stroke-linejoin="round">

                ${roleIllustrations[i] || ''}

            </g>

        </svg>

        <span>${name} gönüllüsü</span>

    </strong>

    <span class="description">
        ${description}
    </span>

    <span class="arrow" aria-hidden="true">
        ↗
    </span>
`;


// ==========================================
// 4. BAŞVURU FORMUNU AÇMA
// ==========================================

    button.addEventListener('click', () => {

        // Önceki form bilgilerini temizle

        form.reset();

        form.hidden = false;

        result.hidden = true;


        // Seçilen gönüllülük alanının adını göster

        document.querySelector('#form-title').textContent =
            name + ' gönüllüsü';


        // Önceki soruları temizle

        const fields = document.querySelector('#questions');

        fields.replaceChildren();


// ==========================================
// 5. KATEGORİYE ÖZEL SORULARI OLUŞTURMA
// ==========================================

        questions.forEach((question, j) => {

            const label = document.createElement('label');

            label.textContent = question;
            let input;

const questionText = label.textContent.trim();

if (questionOptions[questionText]) {

    input = document.createElement('select');

    const firstOption = document.createElement('option');

    firstOption.value = '';
    firstOption.textContent = 'Seçiniz';
    firstOption.disabled = true;
    firstOption.selected = true;

    input.append(firstOption);

    questionOptions[questionText].forEach((answer) => {

        const option = document.createElement('option');

        option.value = answer;
        option.textContent = answer;

        input.append(option);

    });

} else {

    input = document.createElement('input');

    input.type = 'text';
    input.maxLength = 250;
    input.placeholder = 'Cevabınızı yazınız';

    if (questionText.includes('bölgelerde')) {
        input.placeholder = 'İl / İlçe';
    }

}

input.name = 'question_' + j;
input.required = true;


            


            label.append(input);

            fields.append(label);

        });


        // Başvuru penceresini göster

        dialog.showModal();

    });


    // Gönüllülük alanını ana sayfaya ekle

    list.append(button);

});


// ==========================================
// 6. BAŞVURU PENCERESİNİ KAPATMA
// ==========================================

document.querySelector('.close').addEventListener('click', () => {

    dialog.close();

});
// ==========================================
// 7. FORMUN GÖNDERİLMESİ
// ==========================================

form.addEventListener('submit', event => {

    event.preventDefault();

    form.reset();

    form.hidden = true;

    result.hidden = false;

    result.innerHTML = `
        <div class="success-screen">

            <div class="success-icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M12 24 L21 33 L37 16"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="3"
                          stroke-linecap="round"
                          stroke-linejoin="round"/>
                </svg>
            </div>

            <span class="success-brand">
                BİR ROTA, BİN UMUT
            </span>

            <h3>Dayanışmaya bir adım daha.</h3>

            <p>
                Zamanını ve emeğini paylaşmaya gönüllü
                olduğun için teşekkür ederiz.
            </p>
             <button type="button" class="success-button">
                Ana sayfaya dön
            </button>

        </div>
    `;

    result.querySelector('.success-button')
        .addEventListener('click', () => {
            dialog.close();
        });

});
// SAYFA KAYDIRMA ANİMASYONLARI

function initScrollReveal() {

    if (!('IntersectionObserver' in window)) {
        return;
    }

    if (window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {
        return;
    }

    const revealElements = document.querySelectorAll(
        '#role-list .role, .route-steps article, .about-content, .about-visual, main section h2'
    );

    const scrollObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {

        element.classList.add('scroll-reveal');

        scrollObserver.observe(element);

    });

}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initScrollReveal
    );

} else {

    initScrollReveal();

}