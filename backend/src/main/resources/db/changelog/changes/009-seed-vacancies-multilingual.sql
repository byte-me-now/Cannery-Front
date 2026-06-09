--liquibase formatted sql

--changeset postalcode:seed-vacancies-multilingual_1
delete from job_applications;
delete from vacancies;

insert into vacancies (department, employment_type, salary_min, salary_max, posted_at, translations) values
(
    'PRODUCTION',
    'FULL_TIME',
    18000,
    25000,
    '2026-05-20 09:00:00',
    '{
      "uk": {
        "title": "Оператор консервної лінії",
        "about": "Запрошуємо активних та відповідальних фахівців на Берегівський консервний завод для роботи на автоматизованих лініях виробництва овочевих консервів, соків та варення. Сезонний пік виробництва припадає на серпень-жовтень, під час якого забезпечується додаткове преміювання.",
        "location": "Берегове",
        "responsibilities": [
          "Керування автоматизованими закаточними машинами та лініями розливу консервації",
          "Контроль параметрів стерилізації в автоклавах згідно з технологічними картами",
          "Налаштування та підготовка обладнання до роботи, проведення санітарної обробки лінії",
          "Моніторинг герметичності банок та якості наклеювання етикеток на лінії",
          "Дотримання правил техніки безпеки та виробничої санітарії"
        ],
        "requirements": [
          "Технічна освіта або досвід роботи на виробничому обладнанні від 1 року",
          "Знання будови та принципів роботи консервного обладнання",
          "Наявність діючої медичної книжки (обов''язково)",
          "Уважність до деталей, швидкість реакції та висока дисциплінованість"
        ],
        "offers": [
          "Стабільно висока заробітна плата (оклад + сезонні премії)",
          "Змінний графік роботи (2/2, включаючи нічні зміни в пік сезону)",
          "Безкоштовне гаряче харчування в їдальні заводу",
          "Забезпечення якісним фірмовим спецодягом та ЗІЗ"
        ]
      },
      "ru": {
        "title": "Оператор консервной линии",
        "about": "Приглашаем активных и ответственных специалистов на Береговский консервный завод для работы на автоматизированных линиях производства овощных консервов, соков и варенья. Сезонный пик производства приходится на август-октябрь, во время которого обеспечивается дополнительное премирование.",
        "location": "Берегово",
        "responsibilities": [
          "Управление автоматизированными закаточными машинами и линиями розлива консервации",
          "Контроль параметров стерилизации в автоклавах согласно технологическим картам",
          "Настройка и подготовка оборудования к работе, проведение санитарной обработки линии",
          "Мониторинг герметичности банок и качества наклейки этикеток на линии",
          "Соблюдение правил техники безопасности и производственной санитарии"
        ],
        "requirements": [
          "Техническое образование или опыт работы на производственном оборудовании от 1 года",
          "Знание устройства и принципов работы консервного оборудования",
          "Наличие действующей медицинской книжки (обязательно)",
          "Внимательность к деталям, скорость реакции и высокая дисциплинированность"
        ],
        "offers": [
          "Стабильно высокая заработная плата (оклад + сезонные премии)",
          "Сменный график работы (2/2, включая ночные смены в пик сезона)",
          "Бесплатное горячее питание в столовой завода",
          "Обеспечение качественной фирменной спецодеждой и СИЗ"
        ]
      },
      "en": {
        "title": "Canning Line Operator",
        "about": "We invite active and responsible specialists to join the Berehove Cannery for work on automated production lines for canned vegetables, juices, and jams. The seasonal peak of production falls in August-October, during which additional bonuses are provided.",
        "location": "Berehove",
        "responsibilities": [
          "Managing automated sealing machines and canning filling lines",
          "Monitoring sterilization parameters in autoclaves according to technological charts",
          "Setting up and preparing equipment for operation, performing line sanitation",
          "Monitoring can sealing integrity and label application quality on the line",
          "Complying with safety rules and production sanitation standards"
        ],
        "requirements": [
          "Technical education or at least 1 year of experience with industrial machinery",
          "Knowledge of canning equipment structure and operation principles",
          "Valid medical health book (mandatory)",
          "Attention to detail, quick reaction time, and strong discipline"
        ],
        "offers": [
          "Stable high salary (base pay + seasonal bonuses)",
          "Shift-based work schedule (2/2, including night shifts during the peak season)",
          "Free hot meals in the factory canteen",
          "Provision of high-quality corporate uniforms and personal protective equipment"
        ]
      }
    }'
),
(
    'QUALITY_CONTROL',
    'FULL_TIME',
    22000,
    32000,
    '2026-05-21 10:30:00',
    '{
      "uk": {
        "title": "Інспектор контролю якості",
        "about": "Берегівський консервний завод запрошує інспектора контролю якості до нашої лабораторії. Ми випускаємо продукцію за найсуворішими стандартами ДСТУ та HACCP, тому контроль кожного етапу є критично важливим для забезпечення бездоганного смаку нашої консервації.",
        "location": "Берегове",
        "responsibilities": [
          "Вхідний контроль якості сировини (овочів, фруктів) від місцевих закарпатських фермерів",
          "Перевірка дотримання санітарно-гігієнічних норм персоналом на виробництві",
          "Фізико-хімічний аналіз готової продукції (кислотність, вміст цукру, сухих речовин)",
          "Контроль дотримання температурних режимів пастеризації та стерилізації",
          "Ведення лабораторних журналів та оформлення сертифікатів відповідності"
        ],
        "requirements": [
          "Вища освіта в галузі харчових технологій, хімії або біології",
          "Практичні знання стандартів HACCP (ISO 22000) та ДСТУ",
          "Досвід роботи в хімічній або харчовій лабораторії від 1 року",
          "Наявність діючої медичної книжки та висока відповідальність"
        ],
        "offers": [
          "Конкурентна заробітна плата та офіційне працевлаштування",
          "Змінний графік роботи (позмінно в сезон збору та консервації врожаю)",
          "Сучасне лабораторне обладнання та навчання за рахунок компанії",
          "Повний соціальний пакет, медичне страхування"
        ]
      },
      "ru": {
        "title": "Инспектор контроля качества",
        "about": "Береговский консервный завод приглашает инспектора контроля качества в нашу лабораторию. Мы выпускаем продукцию по строжайшим стандартам ДСТУ и HACCP, поэтому контроль каждого этапа критически важен для обеспечения безупречного вкуса нашей консервации.",
        "location": "Берегово",
        "responsibilities": [
          "Входной контроль качества сырья (овощей, фруктов) от местных закарпатских фермеров",
          "Проверка соблюдения санитарно-гигиенических норм персоналом на производстве",
          "Физико-химический анализ готовой продукции (кислотность, содержание сахара, сухих веществ)",
          "Контроль соблюдения температурных режимов пастеризации и стерилизации",
          "Ведение лабораторных журналов и оформление сертификатов соответствия"
        ],
        "requirements": [
          "Высшее образование в области пищевых технологий, химии или биологии",
          "Практические знания стандартов HACCP (ISO 22000) и ДСТУ",
          "Опыт работы в химической или пищевой лаборатории от 1 года",
          "Наличие действующей медицинской книжки и высокая ответственность"
        ],
        "offers": [
          "Конкурентная заработная плата и официальное трудоустройство",
          "Сменный график работы (посменно в сезон сбора и консервации урожая)",
          "Современное лабораторное оборудование и обучение за счет компании",
          "Полный социальный пакет, медицинская страховка"
        ]
      },
      "en": {
        "title": "Quality Control Inspector",
        "about": "Berehove Cannery is looking for a Quality Control Inspector to join our laboratory. We produce goods in strict compliance with DSTU and HACCP standards, so control at every production stage is vital for the flawless taste of our preserves.",
        "location": "Berehove",
        "responsibilities": [
          "Incoming quality control of raw materials (vegetables, fruits) from local Transcarpathian farmers",
          "Auditing production staff compliance with sanitary and hygiene norms",
          "Conducting physical-chemical analysis of finished goods (acidity, sugar content, dry matter)",
          "Monitoring temperature profiles during pasteurization and autoclave sterilization",
          "Maintaining laboratory logs and issuing compliance certificates"
        ],
        "requirements": [
          "Degree in Food Science, Food Technology, Chemistry, or Biology",
          "Practical knowledge of HACCP (ISO 22000) and DSTU standards",
          "At least 1 year of experience in a chemical or food testing laboratory",
          "Valid medical health book and high attention to detail"
        ],
        "offers": [
          "Competitive salary and official employment package",
          "Shift-based work schedule (shift work during the crop processing season)",
          "Advanced laboratory equipment and corporate training programs",
          "Full social security package and medical insurance"
        ]
      }
    }'
),
(
    'ACCOUNTING',
    'FULL_TIME',
    22000,
    35000,
    '2026-05-22 09:15:00',
    '{
      "uk": {
        "title": "Бухгалтер",
        "about": "Шукаємо досвідченого бухгалтера до фінансового відділу нашого заводу в м. Берегове. Ви будете забезпечувати ведення обліку виробничих операцій, роботу з фермерськими господарствами та контроль розрахунків з постачальниками та покупцями.",
        "location": "Берегове",
        "responsibilities": [
          "Ведення бухгалтерського та податкового обліку виробничих витрат консервного заводу",
          "Калькулювання собівартості готової продукції (овочеві консерви, соки, джеми)",
          "Первинний облік операцій з постачальниками сировини, тари та пакувальних матеріалів",
          "Підготовка податкової звітності та взаємодія з державними органами контролю",
          "Участь у проведенні інвентаризацій на складах сировини та готової продукції"
        ],
        "requirements": [
          "Вища фінансова або економічна освіта (Бухгалтерський облік та аудит)",
          "Досвід роботи бухгалтером на виробничому підприємстві від 3 років (харчова промисловість буде перевагою)",
          "Впевнений користувач 1С:Підприємство 8, M.E.Doc, Excel",
          "Знання податкового законодавства України та специфіки обліку ПДВ у виробництві"
        ],
        "offers": [
          "Стабільна робота на провідному підприємстві Закарпаття із заробітною платою 22 000 – 35 000 ₴",
          "Стандартний графік роботи: Пн-Пт з 08:00 до 17:00",
          "Сучасний офіс на території заводу з комфортним робочим місцем",
          "Професійний розвиток та регулярне навчання за рахунок компанії"
        ]
      },
      "ru": {
        "title": "Бухгалтер",
        "about": "Береговский консервный завод приглашает опытного бухгалтера в финансовый отдел. Вы будете обеспечивать ведение учета производственных операций, работу с фермерскими хозяйствами и контроль расчетов с поставщиками и покупателями.",
        "location": "Берегово",
        "responsibilities": [
          "Ведение бухгалтерского и налогового учета производственных расходов консервного завода",
          "Калькулирование себестоимости готовой продукции (овощные консервы, соки, джемы)",
          "Первичный учет операций с поставщиками сырья, тары и упаковочных материалов",
          "Подготовка налоговой отчетности и взаимодействие с государственными органами контроля",
          "Участие в проведении инвентаризаций на складах сырья и готовой продукции"
        ],
        "requirements": [
          "Высшее финансовое или экономическое образование (Бухгалтерский учет и аудит)",
          "Опыт работы бухгалтером на производственном предприятии от 3 лет (пищевая промышленность будет преимуществом)",
          "Уверенный пользователь 1С:Предприятие 8, M.E.Doc, Excel",
          "Знание налогового законодательства Украины и специфики учета НДС в производстве"
        ],
        "offers": [
          "Стабильная работа на ведущем предприятии Закарпатья с заработной платой 22 000 – 35 000 ₴",
          "Стандартный график работы: Пн-Пт с 08:00 до 17:00",
          "Современный офис на территории завода с комфортным рабочим местом",
          "Профессиональный рост и регулярное обучение за счет компании"
        ]
      },
      "en": {
        "title": "Accountant",
        "about": "We are seeking an experienced Accountant for the finance department of our plant in Berehove. You will be responsible for production operations accounting, transactions with local farming enterprises, and accounts payable/receivable control.",
        "location": "Berehove",
        "responsibilities": [
          "Managing bookkeeping and tax accounting of cannery manufacturing expenses",
          "Calculating the cost of finished goods (canned vegetables, juices, jams)",
          "Recording primary transactions with suppliers of raw materials, glass, and tin packaging",
          "Preparing tax statements and reporting to governmental regulatory authorities",
          "Participating in stock-takes at raw material and finished goods warehouses"
        ],
        "requirements": [
          "Degree in Accounting, Finance, or Economics",
          "At least 3 years of accounting experience in a manufacturing enterprise (food processing is a major plus)",
          "Proficiency in 1C:Enterprise 8, M.E.Doc, and advanced Excel",
          "Deep knowledge of Ukrainian tax legislation and VAT specifics in manufacturing"
        ],
        "offers": [
          "Stable employment at a leading Transcarpathian enterprise with a salary of 22,000 – 35,000 ₴",
          "Standard work schedule: Mon-Fri, 08:00 to 17:00",
          "Modern office located at the factory with comfortable workspaces",
          "Career development and regular professional training sponsored by the company"
        ]
      }
    }'
),
(
    'LOGISTICS',
    'FULL_TIME',
    17000,
    23000,
    '2026-05-23 08:45:00',
    '{
      "uk": {
        "title": "Оператор складу",
        "about": "Берегівський консервний завод шукає оператора складу для приймання сільськогосподарської продукції від закарпатських фермерів, розміщення та обліку тари, а також відвантаження готових консервованих товарів дистриб''юторам.",
        "location": "Берегове",
        "responsibilities": [
          "Приймання сировини (овочі, фрукти) та пакувальних матеріалів відповідно до накладних",
          "Завантаження, розвантаження та розміщення палет із консервацією за допомогою навантажувача",
          "Формування партій готової продукції для відправки національним торговельним мережам",
          "Контроль умов зберігання продукції відповідно до вимог санітарії та товарного сусідства",
          "Участь у планових інвентаризаціях та робота з терміналами збору даних (ТЗД)"
        ],
        "requirements": [
          "Досвід роботи на складі або виробництві від 1 року",
          "Наявність посвідчення водія автонавантажувача (бажано)",
          "Розуміння правил розміщення товарів, вимог безпеки та санітарних норм",
          "Відповідальність, пунктуальність та відсутність протипоказань до фізичної праці"
        ],
        "offers": [
          "Офіційна оплата праці 17 000 – 23 000 ₴ (оклад + щомісячні бонуси за обсяги обробки)",
          "Змінний графік роботи (позмінно в сезон заготівлі овочів серпень-жовтень)",
          "Сучасний складський комплекс із комфортними побутовими приміщеннями",
          "Безкоштовні обіди та якісний робочий спецодяг"
        ]
      },
      "ru": {
        "title": "Оператор склада",
        "about": "Береговский консервный завод ищет оператора склада для приемки сельскохозяйственной продукции от закарпатских фермеров, размещения и учета тары, а также отгрузки готовых консервированных товаров дистрибьюторам.",
        "location": "Берегово",
        "responsibilities": [
          "Приемка сырья (овощи, фрукты) и упаковочных материалов в соответствии с накладными",
          "Погрузка, разгрузка и размещение паллет с консервацией с помощью погрузчика",
          "Формирование партий готовой продукции для отправки национальным торговым сетям",
          "Контроль условий хранения продукции в соответствии с требованиями санитарии",
          "Участие в плановых инвентаризациях и работа с терминалами данных (ТСД)"
        ],
        "requirements": [
          "Опыт работы на складе или производстве от 1 года",
          "Наличие удостоверения водителя автопогрузчика (желательно)",
          "Понимание правил размещения товаров, требований безопасности и санитарных норм",
          "Ответственность, пунктуальность и отсутствие противопоказаний к физическому труду"
        ],
        "offers": [
          "Официальная оплата труда 17 000 – 23 000 ₴ (оклад + ежемесячные бонусы за объемы обработки)",
          "Сменный график работы (посменно в сезон заготовки овощей август-октябрь)",
          "Современный складской комплекс с комфортными бытовыми помещениями",
          "Бесплатные обеды и качественная рабочая спецодежда"
        ]
      },
      "en": {
        "title": "Warehouse Operator",
        "about": "Berehove Cannery is seeking a Warehouse Operator to handle agricultural goods acceptance from local Transcarpathian farmers, storage allocation, tin/glass packaging inventory management, and finished preserves shipment dispatch.",
        "location": "Berehove",
        "responsibilities": [
          "Receiving raw agricultural products and packaging materials against waybills",
          "Loading, unloading, and stacking pallets of canned goods using a forklift",
          "Bundling and preparing orders of finished preserves for dispatch to nationwide retail chains",
          "Monitoring goods storage environment matching safety and sanitary guidelines",
          "Participating in stock counts and operating handheld scanner terminals (RF terminals)"
        ],
        "requirements": [
          "At least 1 year of experience in warehouse operations or industrial logistics",
          "Forklift operator license (preferred)",
          "Understanding of stock placement rules, safety standards, and hygiene requirements",
          "High reliability, punctuality, and fitness for physical tasks"
        ],
        "offers": [
          "Official salary of 17,000 – 23,000 ₴ (base pay + monthly throughput bonuses)",
          "Shift-based work schedule (shift work during the peak processing season August-October)",
          "Modern warehouse complex with comfortable breakrooms and amenities",
          "Free lunches and quality workwear provided"
        ]
      }
    }'
);
