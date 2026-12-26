import type { Language } from "../../contexts/LanguageContext";

export interface LegalSection { heading: string; body: string[]; list?: string[] }
export interface LegalText { title: string; updatedOn: string; intro: string[]; sections: LegalSection[]; closingNote?: string }

/**
 * Operator name and e-mail were supplied by the owner; phone and location are
 * the ones already published on the site. The full postal address (§ 5 ECG) is
 * still missing: ask the owner, never invent one.
 */
const OPERATOR = "Furkan Yonat";
const EMAIL = "office@fures.tech";
const PHONE = "+43 664 99735268";

export const IMPRINT: Record<Language, LegalText> = {
  de: {
    title: "Impressum",
    updatedOn: "Stand: Dezember 2026",
    intro: ["Angaben zum Betreiber der Website fures.tech."],
    sections: [
      { heading: "Medieninhaber und verantwortlich für den Inhalt", body: [OPERATOR, "Maria Alm, Salzburg, Österreich"] },
      { heading: "Kontakt", body: [`E-Mail: ${EMAIL}`, `Telefon: ${PHONE}`] },
      { heading: "Projekt", body: ["Fures Tech ist ein Projekt von Tourismus Förder Verband (https://tourismusverband.net/)."] },
      { heading: "Einsatz von KI", body: ["Ein Teil der Texte und Bilder auf dieser Website und auf unserem Instagram-Kanal ist mit Hilfe von KI entstanden."] },
      { heading: "Haftung für Links", body: ["Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich."] },
    ],
  },
  tr: {
    title: "Künye",
    updatedOn: "Güncelleme: Aralık 2026",
    intro: ["fures.tech sitesinin işletmecisine ait bilgiler."],
    sections: [
      { heading: "Site sahibi ve içerikten sorumlu", body: [OPERATOR, "Maria Alm, Salzburg, Avusturya"] },
      { heading: "İletişim", body: [`E-posta: ${EMAIL}`, `Telefon: ${PHONE}`] },
      { heading: "Proje", body: ["Fures Tech, Tourismus Förder Verband'ın bir projesidir (https://tourismusverband.net/)."] },
      { heading: "Yapay zekâ kullanımı", body: ["Bu sitedeki ve Instagram kanalımızdaki metin ve görsellerin bir bölümü yapay zekâ yardımıyla hazırlandı."] },
      { heading: "Bağlantılar", body: ["Bağlantı verilen dış sitelerin içeriğinden yalnızca o sitelerin sahipleri sorumludur."] },
    ],
  },
  en: {
    title: "Legal notice",
    updatedOn: "Last updated: December 2026",
    intro: ["Information about the operator of the website fures.tech."],
    sections: [
      { heading: "Owner and responsible for the content", body: [OPERATOR, "Maria Alm, Salzburg, Austria"] },
      { heading: "Contact", body: [`Email: ${EMAIL}`, `Phone: ${PHONE}`] },
      { heading: "Project", body: ["Fures Tech is a project of Tourismus Förder Verband (https://tourismusverband.net/)."] },
      { heading: "Use of AI", body: ["Some of the texts and pictures on this website and on our Instagram channel were made with the help of AI."] },
      { heading: "External links", body: ["The operators of linked external sites are solely responsible for their content."] },
    ],
  },
  ru: {
    title: "Выходные данные",
    updatedOn: "Обновлено: декабрь 2026",
    intro: ["Сведения о владельце сайта fures.tech."],
    sections: [
      { heading: "Владелец и ответственный за содержание", body: [OPERATOR, "Мария-Альм, Зальцбург, Австрия"] },
      { heading: "Контакты", body: [`E-mail: ${EMAIL}`, `Телефон: ${PHONE}`] },
      { heading: "Проект", body: ["Fures Tech — проект Tourismus Förder Verband (https://tourismusverband.net/)."] },
      { heading: "Использование ИИ", body: ["Часть текстов и изображений на этом сайте и в нашем Instagram создана с помощью ИИ."] },
      { heading: "Внешние ссылки", body: ["За содержание внешних сайтов отвечают исключительно их владельцы."] },
    ],
  },
};

/** Describes what the site really does. Change it together with the code, not before. */
export const PRIVACY: Record<Language, LegalText> = {
  de: {
    title: "Datenschutzerklärung",
    updatedOn: "Stand: 26. Dezember 2026",
    intro: ["Diese Website kommt ohne Werbung, ohne Besucheranalyse und ohne Tracking aus. Hier steht, welche Daten trotzdem anfallen und was damit geschieht."],
    sections: [
      { heading: "Verantwortlich", body: [`${OPERATOR}, Maria Alm, Österreich`, `E-Mail: ${EMAIL}, Telefon: ${PHONE}`] },
      { heading: "Aufruf der Website", body: ["Die Website liegt bei Netlify, Inc. (USA). Beim Aufruf verarbeitet Netlify technische Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp, um die Seite auszuliefern und Angriffe abzuwehren. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und erreichbaren Website (Art. 6 Abs. 1 lit. f DSGVO).", "Wer nur fures.tech aufruft, landet automatisch in der passenden Sprache. Dafür wertet Netlify das Land der Verbindung und die Spracheinstellung des Browsers aus. Wir speichern diese Angaben nicht."] },
      { heading: "Formulare", body: ["Wenn Sie uns über das Kontakt- oder Terminformular schreiben, verarbeiten wir die Angaben, die Sie eintragen: Name, E-Mail-Adresse und Nachricht sowie freiwillig Telefon, Betrieb und Wunschtermin. Wir brauchen sie, um Ihnen zu antworten und ein Angebot vorzubereiten (Art. 6 Abs. 1 lit. b DSGVO).", "Die Formulare werden über Netlify übermittelt und dort gespeichert. Wir erhalten eine Benachrichtigung per E-Mail."] },
      { heading: "E-Mail, Telefon und WhatsApp", body: ["Schreiben Sie uns per E-Mail oder WhatsApp oder rufen Sie an, verarbeiten wir Ihre Nachricht und Ihre Kontaktdaten zum selben Zweck. Bei WhatsApp gelten zusätzlich die Bestimmungen des Anbieters Meta."] },
      { heading: "Empfänger und Übermittlung in die USA", body: ["Ihre Daten gehen nur an Dienstleister, die wir für den Betrieb brauchen, vor allem für Hosting und E-Mail, sowie an Behörden, wenn ein Gesetz es verlangt. Netlify verarbeitet Daten auch in den USA. Einzelheiten beschreibt der Anbieter unter https://www.netlify.com/privacy/."] },
      { heading: "Speicherdauer", body: ["Anfragen löschen wir, sobald sie erledigt sind und keine gesetzliche Pflicht dagegen spricht. Unterlagen zu Verträgen und Rechnungen bewahren wir so lange auf, wie es das Steuerrecht verlangt, in Österreich in der Regel sieben Jahre."] },
      { heading: "KI-Chat", body: ["Im Chat antwortet die KI Singra. Ihre Nachrichten gehen verschlüsselt über Cloudflare, Inc. (USA) an unseren eigenen Rechner; dort schreibt ein lokales KI-Modell die Antwort. Wir geben die Nachrichten an keinen KI-Anbieter weiter. Rechtsgrundlage ist die Beantwortung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse an einer schnellen Auskunft (lit. f).", "Wir speichern die Nachrichten mit Zeitpunkt, Sprache und Adresse der geöffneten Seite, können sie lesen und selbst antworten. 90 Tage nach der letzten Nachricht wird der Chat gelöscht; mit „Chat löschen“ geht es sofort. Die IP-Adresse speichern wir nicht. Antworten der KI können falsch sein und sind kein Angebot.", "Wenn Sie die Nachricht sprechen, wandelt der Anbieter Ihres Browsers (zum Beispiel Google oder Apple) die Stimme in Text um. Das geschieht nur, wenn Sie das Mikrofon antippen."] },
      { heading: "Vorführ-Anwendungen und externe Seiten", body: ["Einige ältere Anwendungen unter fures.tech, etwa Reiseplaner und Karriere-Coach, nutzen KI- und Kartendienste von Google. Was Sie dort eingeben, kann an Google übermittelt werden. Bitte geben Sie dort keine vertraulichen Daten ein.", "Für verlinkte Seiten wie Instagram, deutschda.org oder die Demo von MeinHotel gelten deren eigene Bestimmungen."] },
      { heading: "Ihre Rechte", body: ["Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine E-Mail an uns genügt.", "Außerdem können Sie sich bei der Österreichischen Datenschutzbehörde beschweren: https://www.dsb.gv.at/."] },
    ],
  },
  en: {
    title: "Privacy policy",
    updatedOn: "Last updated: 26 December 2026",
    intro: ["This website works without advertising, visitor analytics or tracking. Here is which data arises anyway and what happens to it."],
    sections: [
      { heading: "Controller", body: [`${OPERATOR}, Maria Alm, Austria`, `Email: ${EMAIL}, phone: ${PHONE}`] },
      { heading: "Visiting the website", body: ["The website is hosted by Netlify, Inc. (USA). When you open a page, Netlify processes technical data such as IP address, time, page and browser type to deliver the page and fend off attacks. The legal basis is our legitimate interest in a secure and available website (Art. 6(1)(f) GDPR).", "If you open just fures.tech, you are taken to the matching language. For this, Netlify looks at the country of the connection and the language setting of the browser. We do not store this information."] },
      { heading: "Forms", body: ["When you use the contact or appointment form, we process what you enter: name, email address and message and, if you wish, phone, company and preferred date. We need this to answer you and prepare an offer (Art. 6(1)(b) GDPR).", "The forms are transmitted through Netlify and stored there. We are notified by email."] },
      { heading: "Email, phone and WhatsApp", body: ["If you email, message or call us, we process your message and contact details for the same purpose. For WhatsApp, the terms of the provider Meta also apply."] },
      { heading: "Recipients and transfers to the USA", body: ["Your data only goes to service providers we need for operation, mainly hosting and email, and to authorities where the law requires it. Netlify also processes data in the USA. The provider describes the details at https://www.netlify.com/privacy/."] },
      { heading: "Storage period", body: ["We delete enquiries once they are settled and no legal duty stands against it. We keep contract and invoice records as long as tax law requires, in Austria usually seven years."] },
      { heading: "AI chat", body: ["In the chat, the AI Singra answers. Your messages travel encrypted through Cloudflare, Inc. (USA) to our own computer, where a local AI model writes the answer. We pass the messages on to no AI provider. The legal basis is answering your enquiry (Art. 6(1)(b) GDPR) and our legitimate interest in quick information (lit. f).", "We store the messages with time, language and the address of the open page, can read them and answer ourselves. The chat is deleted 90 days after the last message, or at once with “Delete chat”. We do not store the IP address. Answers of the AI can be wrong and are not an offer.", "If you speak your message, the provider of your browser (for example Google or Apple) turns the voice into text. This happens only when you tap the microphone."] },
      { heading: "Demo applications and external sites", body: ["Some older applications under fures.tech, such as the trip planners and the career coach, use AI and map services by Google. What you enter there may be transmitted to Google. Please do not enter confidential data there.", "Linked sites such as Instagram, deutschda.org or the MeinHotel demo have their own terms."] },
      { heading: "Your rights", body: ["You have the right to access, rectification, erasure, restriction of processing, data portability and objection. An email to us is enough.", "You can also complain to the Austrian data protection authority: https://www.dsb.gv.at/."] },
    ],
  },
  tr: {
    title: "Gizlilik politikası",
    updatedOn: "Güncelleme: 26 Aralık 2026",
    intro: ["Bu site reklam, ziyaretçi analizi ve takip olmadan çalışır. Yine de hangi verilerin oluştuğu ve bunlara ne olduğu burada yazıyor."],
    sections: [
      { heading: "Veri sorumlusu", body: [`${OPERATOR}, Maria Alm, Avusturya`, `E-posta: ${EMAIL}, telefon: ${PHONE}`] },
      { heading: "Siteyi açtığınızda", body: ["Site Netlify, Inc. (ABD) üzerinde barınır. Bir sayfa açtığınızda Netlify, sayfayı iletmek ve saldırıları önlemek için IP adresi, zaman, açılan sayfa ve tarayıcı türü gibi teknik verileri işler. Hukuki dayanak, güvenli ve erişilebilir bir site için meşru menfaatimizdir (GDPR md. 6/1-f).", "Yalnız fures.tech adresini açan ziyaretçi uygun dile yönlendirilir. Bunun için Netlify, bağlantının ülkesine ve tarayıcının dil ayarına bakar. Bu bilgileri saklamayız."] },
      { heading: "Formlar", body: ["İletişim ya da randevu formunu kullandığınızda yazdıklarınızı işleriz: ad, e-posta adresi ve mesaj, isterseniz telefon, işletme ve istediğiniz gün. Bunlar size yanıt vermek ve teklif hazırlamak için gereklidir (GDPR md. 6/1-b).", "Formlar Netlify üzerinden iletilir ve orada saklanır. Bize e-posta ile haber gelir."] },
      { heading: "E-posta, telefon ve WhatsApp", body: ["Bize yazdığınızda ya da aradığınızda mesajınızı ve iletişim bilgilerinizi aynı amaçla işleriz. WhatsApp için ayrıca sağlayıcı Meta'nın koşulları geçerlidir."] },
      { heading: "Alıcılar ve ABD'ye aktarım", body: ["Verileriniz yalnızca işletim için gereken hizmet sağlayıcılara, özellikle barındırma ve e-posta hizmetine, bir de yasa gerektirdiğinde resmî kurumlara gider. Netlify verileri ABD'de de işler. Ayrıntılar: https://www.netlify.com/privacy/."] },
      { heading: "Saklama süresi", body: ["Talepleri, iş bittiğinde ve yasal bir engel yoksa sileriz. Sözleşme ve fatura belgelerini vergi hukukunun istediği süre boyunca saklarız. Bu süre Avusturya'da genellikle yedi yıldır."] },
      { heading: "Yapay zekâ sohbeti", body: ["Sohbette yapay zekâ Singra yanıt verir. Mesajlarınız Cloudflare, Inc. (ABD) üzerinden şifreli olarak kendi bilgisayarımıza gelir; yanıtı orada yerel bir yapay zekâ modeli yazar. Mesajları hiçbir yapay zekâ sağlayıcısına vermeyiz. Hukuki dayanak, talebinizin yanıtlanması (GDPR md. 6/1-b) ve hızlı bilgi vermedeki meşru menfaatimizdir (f bendi).", "Mesajları saat, dil ve açık sayfanın adresiyle birlikte saklarız, okuyabilir ve kendimiz yanıtlayabiliriz. Sohbet son mesajdan 90 gün sonra silinir; “Sohbeti sil” ile hemen silinir. IP adresini saklamayız. Yapay zekânın yanıtları yanlış olabilir ve teklif yerine geçmez.", "Mesajınızı konuşarak yazarsanız sesinizi yazıya tarayıcınızın sağlayıcısı (örneğin Google ya da Apple) çevirir. Bu yalnızca mikrofona dokunduğunuzda olur."] },
      { heading: "Deneme uygulamaları ve dış siteler", body: ["fures.tech altındaki bazı eski uygulamalar, örneğin seyahat planlayıcılar ve kariyer koçu, Google'ın yapay zekâ ve harita hizmetlerini kullanır. Oraya yazdıklarınız Google'a iletilebilir. Lütfen gizli bilgi yazmayın.", "Instagram, deutschda.org ya da MeinHotel demosu gibi bağlantı verilen sitelerin kendi koşulları vardır."] },
      { heading: "Haklarınız", body: ["Verilerinize erişme, düzeltme, sildirme, işlemeyi kısıtlama, taşıma ve itiraz etme hakkınız vardır. Bize bir e-posta yazmanız yeterlidir.", "Ayrıca Avusturya Veri Koruma Kurumu'na şikâyette bulunabilirsiniz: https://www.dsb.gv.at/."] },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    updatedOn: "Обновлено: 26 декабря 2026",
    intro: ["Этот сайт работает без рекламы, аналитики посещений и отслеживания. Здесь описано, какие данные всё же возникают и что с ними происходит."],
    sections: [
      { heading: "Ответственный", body: [`${OPERATOR}, Мария-Альм, Австрия`, `E-mail: ${EMAIL}, телефон: ${PHONE}`] },
      { heading: "Посещение сайта", body: ["Сайт размещён у Netlify, Inc. (США). При открытии страницы Netlify обрабатывает технические данные: IP-адрес, время, страницу и тип браузера, чтобы доставить страницу и защититься от атак. Правовое основание — наш законный интерес в безопасном и доступном сайте (ст. 6 (1)(f) GDPR).", "Тот, кто открывает просто fures.tech, попадает на подходящий язык. Для этого Netlify учитывает страну подключения и язык браузера. Мы не храним эти сведения."] },
      { heading: "Формы", body: ["Когда вы пользуетесь формой связи или записи, мы обрабатываем то, что вы ввели: имя, e-mail и сообщение, а по желанию телефон, компанию и удобный день. Это нужно, чтобы ответить вам и подготовить предложение (ст. 6 (1)(b) GDPR).", "Формы передаются через Netlify и хранятся там. Мы получаем уведомление по почте."] },
      { heading: "E-mail, телефон и WhatsApp", body: ["Если вы пишете или звоните нам, мы обрабатываем ваше сообщение и контактные данные с той же целью. Для WhatsApp дополнительно действуют условия компании Meta."] },
      { heading: "Получатели и передача в США", body: ["Ваши данные получают только поставщики, необходимые для работы сайта, прежде всего хостинг и почта, а также ведомства, если этого требует закон. Netlify обрабатывает данные и в США. Подробности: https://www.netlify.com/privacy/."] },
      { heading: "Срок хранения", body: ["Мы удаляем запросы, когда они решены и закон не требует иного. Документы по договорам и счетам храним столько, сколько требует налоговое право, в Австрии обычно семь лет."] },
      { heading: "Чат с ИИ", body: ["В чате отвечает искусственный интеллект Singra. Ваши сообщения в зашифрованном виде идут через Cloudflare, Inc. (США) на наш собственный компьютер, где ответ пишет локальная модель. Мы не передаём сообщения поставщикам ИИ. Правовое основание: ответ на ваш запрос (ст. 6 (1) b GDPR) и наш законный интерес быстро давать информацию (лит. f).", "Мы храним сообщения вместе со временем, языком и адресом открытой страницы, можем читать их и отвечать сами. Чат удаляется через 90 дней после последнего сообщения или сразу кнопкой «Удалить чат». IP-адрес мы не сохраняем. Ответы ИИ могут быть ошибочными и не являются предложением.", "Если вы диктуете сообщение, голос в текст переводит поставщик вашего браузера (например, Google или Apple). Это происходит, только когда вы нажимаете на микрофон."] },
      { heading: "Демонстрационные приложения и внешние сайты", body: ["Некоторые старые приложения на fures.tech, например планировщики поездок и карьерный коуч, используют ИИ и карты Google. Введённое там может передаваться в Google. Пожалуйста, не вводите конфиденциальные данные.", "У внешних сайтов, таких как Instagram, deutschda.org или демо MeinHotel, свои условия."] },
      { heading: "Ваши права", body: ["Вы имеете право на доступ, исправление, удаление, ограничение обработки, перенос данных и возражение. Достаточно написать нам.", "Вы также можете подать жалобу в австрийский орган по защите данных: https://www.dsb.gv.at/."] },
    ],
  },
};

export const COOKIES: Record<Language, LegalText> = {
  de: {
    title: "Cookies",
    updatedOn: "Stand: 26. Dezember 2026",
    intro: ["Diese Website setzt keine Cookies. Deshalb gibt es auch kein Cookie-Banner."],
    sections: [
      { heading: "Was Ihr Browser speichert", body: ["Wenn Sie zwischen heller und dunkler Ansicht wechseln, merkt sich Ihr Browser diese Wahl (Eintrag „fures-theme“). Sie bleibt auf Ihrem Gerät und wird nicht an uns übertragen. Sie können sie jederzeit über die Browsereinstellungen löschen.", "Wenn Sie den Chat benutzen, merkt sich der Browser außerdem die Nummer Ihres Chats (Eintrag „singra-helfer“), bis Sie ihn löschen. Sie wird nur an unseren Rechner gesendet, um Ihren Chat wieder zu öffnen."] },
      { heading: "Andere Seiten und Anwendungen", body: ["Verlinkte Seiten wie Instagram und die eigenständigen Vorführ-Anwendungen unter fures.tech können eigene Einträge oder Cookies anlegen."] },
    ],
  },
  en: {
    title: "Cookies",
    updatedOn: "Last updated: 26 December 2026",
    intro: ["This website does not set cookies. That is why there is no cookie banner."],
    sections: [
      { heading: "What your browser stores", body: ["If you switch between the light and dark view, your browser remembers the choice (entry “fures-theme”). It stays on your device and is not sent to us. You can delete it in the browser settings at any time.", "If you use the chat, the browser also remembers the number of your chat (entry “singra-helfer”) until you delete it. It is sent only to our computer to open your chat again."] },
      { heading: "Other sites and applications", body: ["Linked sites such as Instagram and the separate demo applications under fures.tech may create entries or cookies of their own."] },
    ],
  },
  tr: {
    title: "Çerezler",
    updatedOn: "Güncelleme: 26 Aralık 2026",
    intro: ["Bu site çerez kullanmaz. Bu yüzden çerez uyarısı da yoktur."],
    sections: [
      { heading: "Tarayıcınız ne saklar", body: ["Açık ve koyu görünüm arasında geçiş yaparsanız tarayıcınız bu seçimi hatırlar (“fures-theme” kaydı). Kayıt cihazınızda kalır, bize gönderilmez. İstediğiniz zaman tarayıcı ayarlarından silebilirsiniz.", "Sohbeti kullanırsanız tarayıcı, siz silene kadar sohbetinizin numarasını da saklar (“singra-helfer” kaydı). Bu numara yalnızca sohbetinizi yeniden açmak için bilgisayarımıza gönderilir."] },
      { heading: "Diğer siteler ve uygulamalar", body: ["Instagram gibi bağlantı verilen siteler ve fures.tech altındaki ayrı deneme uygulamaları kendi kayıtlarını ya da çerezlerini oluşturabilir."] },
    ],
  },
  ru: {
    title: "Файлы cookie",
    updatedOn: "Обновлено: 26 декабря 2026",
    intro: ["Этот сайт не использует файлы cookie. Поэтому здесь нет и уведомления о них."],
    sections: [
      { heading: "Что хранит ваш браузер", body: ["Если вы переключаете светлый и тёмный вид, браузер запоминает выбор (запись «fures-theme»). Она остаётся на вашем устройстве и нам не передаётся. Её можно удалить в настройках браузера.", "Если вы пользуетесь чатом, браузер также хранит номер вашего чата (запись «singra-helfer»), пока вы его не удалите. Он отправляется только на наш компьютер, чтобы снова открыть чат."] },
      { heading: "Другие сайты и приложения", body: ["Внешние сайты, например Instagram, и отдельные демонстрационные приложения на fures.tech могут создавать собственные записи или cookie."] },
    ],
  },
};

/** Turkish law asks for a separate notice; the other languages are covered by the privacy policy. */
export const KVKK: LegalText = {
    title: "KVKK Aydınlatma Metni",
    updatedOn: "Güncelleme tarihi: 26 Aralık 2026",
    intro: [
      "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu sıfatıyla işlediğimiz kişisel verilere ilişkin sizleri aydınlatıyoruz.",
      "Bu metin; veri toplama yöntemlerimizi, amaçlarımızı, hukuki sebeplerimizi, aktarım süreçlerimizi ve veri sahibi olarak haklarınızı açıklar."
    ],
    sections: [
      {
        heading: "Kişisel Verilerin Toplanma Yöntemi",
        body: ["Kişisel verileriniz; web sitemizde yer alan iletişim ve randevu formları, e-posta/telefon yazışmaları, fiziki formlar, iş ortaklarımız ve hizmet sözleşmelerimiz aracılığıyla otomatik veya kısmen otomatik yollarla toplanabilir.", "Müşteri adaylarımız, tedarikçilerimiz, iş ortaklarımız, çalışan adaylarımız ve etkinlik katılımcılarımız veri işleme kapsamındadır."]
      },
      {
        heading: "İşleme Amaçları",
        body: ["Kişisel verilerinizi aşağıdaki amaçlarla işleriz:"],
        list: ["Hizmet tekliflerinin hazırlanması, sözleşmelerin kurulması ve ifası", "Proje, bakım ve destek süreçlerinin yürütülmesi", "Finans, muhasebe ve vergi yükümlülüklerinin yerine getirilmesi", "Kurumsal iletişim, etkinlik yönetimi ve pazarlama faaliyetlerinin planlanması", "Yasal taleplerin takibi ve yükümlülüklerin yerine getirilmesi", "Bilgi güvenliği ve operasyonel risklerin yönetilmesi"]
      },
      {
        heading: "Hukuki Sebepler",
        body: ["Kişisel verilerinizi KVKK'nın 5. ve 6. maddelerinde belirtilen aşağıdaki hukuki sebeplere dayanarak işleriz:"],
        list: ["Kanunlarda açıkça öngörülmesi", "Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması", "Veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi", "Bir hakkın tesisi, kullanılması veya korunması", "Temel hak ve özgürlüklerinize zarar vermemek kaydıyla veri sorumlusunun meşru menfaati", "Açık rızanızın bulunması (özellikle pazarlama iletişimleri ve etkinlikler için)"]
      },
      {
        heading: "Veri Aktarımları",
        body: ["Kişisel verileriniz aşağıdaki taraflarla paylaşılabilir:"],
        list: ["Bulut bilişim, barındırma, e-posta ve iletişim teknolojileri sağlayıcıları", "Muhasebe, finans ve hukuk danışmanları", "İş ortaklarımız ve alt yüklenicilerimiz (sözleşme kapsamında gerekli hallerde)", "Yetkili kamu kurum ve kuruluşları", "Yurt dışına veri aktarımı gereken durumlarda, KVKK'nın 9. maddesi kapsamında Kurul tarafından belirlenen yeterlilik kararlarına ve standart sözleşmelere uygun hareket edilir."]
      },
      {
        heading: "Veri Sahibi Hakları",
        body: ["KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:"],
        list: ["Kişisel verilerinizin işlenip işlenmediğini öğrenme", "İşlenmişse buna ilişkin bilgi talep etme", "İşleme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme", "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme", "Eksik veya yanlış işlenmişse düzeltilmesini isteme", "KVKK'nın 7. maddesi kapsamında silinmesini veya yok edilmesini isteme", "Bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme", "İşlenen verilerin münhasıran otomatik sistemler ile analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme", "Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme"]
      },
      {
        heading: "Başvuru Yöntemleri",
        body: ["Haklarınıza ilişkin taleplerinizi yazılı olarak veya kayıtlı elektronik posta (KEP), güvenli elektronik imza ya da tarafımıza daha önce bildirdiğiniz ve sistemimizde kayıtlı bulunan e-posta adresinizi kullanarak office@fures.tech adresine iletebilirsiniz.", "Başvurularınızı kimliğinizi doğrulayan belgelerle birlikte bize ulaştırmanız gerekmektedir. Talepleriniz en geç 30 gün içinde sonuçlandırılır; maliyet gerektiren işlemler için Kişisel Verileri Koruma Kurumu tarafından belirlenen tarifedeki ücret talep edilebilir."]
      }
    ],
    closingNote:
      "Bu Aydınlatma Metni, faaliyetlerimiz veya mevzuattaki değişiklikler doğrultusunda güncellenebilir. Güncel metne her zaman bu sayfadan erişebilirsiniz."
  };
