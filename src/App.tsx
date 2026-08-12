import { useEffect, useRef } from "react";

const WA_LINK =
  "https://wa.me/249114866251?text=" +
  encodeURIComponent("مرحبا لمسة، أرغب بطلب إحدى الباقات");

/* ---------- شعار لمسة (زهرة اللوتس الذهبية) ---------- */
function LamsaLogo() {
  return (
    <svg
      viewBox="0 0 200 210"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="شعار لمسة | Lamsa"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="lotusGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6C875" />
          <stop offset="1" stopColor="#C9A24B" />
        </linearGradient>
      </defs>

      {/* البتلة الجانبية اليسرى */}
      <path
        d="M96 150 C 70 148 38 128 40 96 C 62 108 86 122 96 150 Z"
        fill="url(#lotusGold)"
      />
      {/* البتلة الجانبية اليمنى */}
      <path
        d="M104 150 C 130 148 162 128 160 96 C 138 108 114 122 104 150 Z"
        fill="url(#lotusGold)"
      />
      {/* اللهب/البتلة المركزية */}
      <path
        d="M100 20 C 118 62 140 92 100 152 C 60 92 82 62 100 20 Z"
        fill="url(#lotusGold)"
      />
      {/* اللهب الداخلي الأبيض */}
      <path
        d="M100 60 C 110 84 122 100 100 138 C 78 100 90 84 100 60 Z"
        fill="#ffffff"
      />
      {/* اللهب الداخلي الذهبي الصغير */}
      <path
        d="M100 92 C 106 104 113 112 100 138 C 87 112 94 104 100 92 Z"
        fill="url(#lotusGold)"
      />

      {/* الخطوط السوداء المحيطة (تفاصيل رفيعة) */}
      <g fill="none" stroke="#1a1a1a" strokeWidth="2.4" strokeLinecap="round">
        <path d="M100 152 C 82 118 66 104 46 100 C 58 118 78 134 100 152" />
        <path d="M100 152 C 118 118 134 104 154 100 C 142 118 122 134 100 152" />
      </g>

      {/* النص */}
      <text
        x="100"
        y="190"
        textAnchor="middle"
        fontFamily="'Cairo Variable', 'Segoe UI', Tahoma, sans-serif"
        fontWeight="800"
        fontSize="26"
        fill="#1a1a1a"
      >
        لمسة
      </text>
    </svg>
  );
}

/* ---------- أيقونات ---------- */
function CheckIcon() {
  return (
    <svg
      className="check"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9" stroke="#C9A24B" strokeWidth="1.5" />
      <path
        d="M6 10.3l2.6 2.7L14 7.5"
        stroke="#E6C875"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ size = 22, color = "#04200e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 7c0 5.44-4.45 9.87-9.9 9.87zm8.42-18.29A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.32-1.66a11.9 11.9 0 0 0 5.67 1.44h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.48-8.4z" />
    </svg>
  );
}

/* ---------- تأثير الظهور عند التمرير ---------- */
function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* ---------- شريط متحرك ---------- */
const MARQUEE_ITEMS = [
  "صور بجودة استوديو",
  "وصف يبيع فعلاً",
  "تسليم خلال ٢٤–٤٨ ساعة",
  "تشاهد قبل أن تدفع",
  "متخصصون في العطور",
  "قيمة حقيقية مقابل كل دولار",
];

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== */

export default function App() {
  return (
    <div dir="rtl">
      {/* ═══════ ١. Hero ═══════ */}
      <header className="hero">
        <div className="hero-grid-lines" />
        <div className="brand-bar">
          <div className="brand-inner">
            <span className="brand-logo">
              <LamsaLogo />
            </span>
            <span className="brand-name">وكالة لمسة</span>
          </div>
        </div>
        <div className="container">
          <h1>
            منتجك يستحق أن يظهر بمستوى يليق به…
            <br />
            <span className="gold-text">نحوّل صورة ووصف منتج عطرك إلى آلة بيع.</span>
          </h1>
          <p className="hero-sub">
            «لمسة» وكالة رقمية تعمل عن بُعد، متخصصة في متاجر العطور والبخور والمسك.
            ترسل صورة منتجك — وتستلم صوراً بجودة استوديو ووصفاً وإعلانات تبيع، جاهزة
            للنشر خلال ٢٤–٤٨ ساعة.
          </p>
          <div className="hero-cta">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <WhatsAppIcon />
              اطلب باقتك الآن عبر واتساب
            </a>
            <p className="hero-note">
              تشاهد الكونسبت وتوافق عليه قبل أن تُكمل الدفع — صفر مخاطرة.
            </p>
          </div>

          <div className="trust-bar">
            <div className="trust-item">
              <CheckIcon /> تسليم خلال ٢٤–٤٨ ساعة
            </div>
            <div className="trust-item">
              <CheckIcon /> موافقة قبل إكمال الدفع
            </div>
            <div className="trust-item">
              <CheckIcon /> جودة استوديو احترافية
            </div>
            <div className="trust-item">
              <CheckIcon /> صور منتجك الحقيقية
            </div>
          </div>
        </div>
      </header>

      <Marquee />

      {/* ═══════ ٢. المشكلة ═══════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">هل تعاني من هذا؟</span>
              <h2 className="section-title">
                منتجك ممتاز… لكن طريقة عرضه <span className="gold-text">لا تنصفه</span>
              </h2>
              <p className="section-sub">
                في سوق العطور، العميل يشتري بعينه قبل أنفه. إن وجدت نفسك في إحدى هذه
                الحالات — فأنت في المكان الصحيح تماماً:
              </p>
            </div>
          </Reveal>

          <div className="grid-3">
            <Reveal>
              <div className="card">
                <div className="card-icon">📱</div>
                <h3>صور لا تعكس فخامة عطرك</h3>
                <p>
                  إضاءة صفراء وخلفية مشتتة تجعل منتجاً فاخراً يبدو عادياً — فيغادر
                  الزائر دون أن يضغط «شراء» مهما كان العطر مميزاً.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card">
                <div className="card-icon">⏳</div>
                <h3>الاستوديو مكلف… وبطيء</h3>
                <p>
                  جلسة تصوير لكل منتج تعني مبالغ كبيرة وحجزاً وشحناً وانتظاراً لأسابيع —
                  وقت لا تملكه عند إطلاق تشكيلة جديدة.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card">
                <div className="card-icon">✍️</div>
                <h3>وصف يشرح… ولا يبيع</h3>
                <p>
                  «عود فاخر، ثبات عالي» — جملة يكررها الجميع. بدون كلمات تلامس خيال
                  عميلك، تبقى صفحة المنتج صامتة لا تحوّل الزيارة إلى طلب.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ ٣. الحل + القيمة ═══════ */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">الحل الكامل من لمسة</span>
              <h2 className="section-title">
                كل ما يحتاجه منتجك ليبيع… <span className="gold-text">في حزمة واحدة</span>
              </h2>
              <p className="section-sub">
                لا تشتري «صوراً» فقط — بل منظومة محتوى بيعية متكاملة لكل منتج، جاهزة
                للنشر فوراً على انستغرام وسلة وزد.
              </p>
            </div>
          </Reveal>

          <div className="deliver-wrap">
            <Reveal>
              <div className="deliver-box">
                <h3>ما تستلمه عن كل منتج واحد</h3>
                <ul className="deliver-list">
                  <li>
                    <CheckIcon />
                    <span>
                      <strong>٥ صور بجودة استوديو</strong> — منتجك الحقيقي في بيئات فاخرة
                      متنوعة (رخام، حرير، عود، إضاءة سينمائية) جاهزة للنشر والإعلانات.
                    </span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>
                      <strong>وصف مبيعات كامل</strong> — بلغة تلامس حواس عميلك الخليجي
                      وتدفعه لإتمام الشراء، لا مجرد سرد للمكونات.
                    </span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>
                      <strong>٣ نسخ إعلانية جاهزة</strong> — لإعلانات انستغرام وسناب وتيك
                      توك، بزوايا بيعية مختلفة تختار منها ما يناسبك.
                    </span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>
                      <strong>١٥ هاشتاجاً مدروساً</strong> — مختارة لجمهور العطور في
                      السعودية والإمارات لزيادة وصول منشوراتك.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="value-note">
                <h3>وعدنا لك — بكل وضوح</h3>
                <p>
                  نأخذ صورة منتجك الحقيقية ونضعها في بيئة احترافية — لا نقدّم منتجاً
                  وهمياً. ما يصل لعميلك مطابق تماماً لما سيستلمه، فقط بأبهى صورة.
                </p>
                <p>
                  جودة إنتاج عالية، سرعة لا يجاريها استوديو تقليدي، وسعر يمنحك قيمة
                  حقيقية مقابل كل دولار — هذا هو المعيار الذي نشتغل به في كل طلب.
                </p>
              </div>
            </Reveal>
          </div>

          {/* خطوات الطلب */}
          <Reveal>
            <div className="section-head" style={{ marginTop: 70 }}>
              <span className="eyebrow">أسهل مما تتخيل</span>
              <h2 className="section-title" style={{ fontSize: "1.6rem" }}>
                ثلاث خطوات فقط… <span className="gold-text">وتستلم محتوى يبيع</span>
              </h2>
            </div>
          </Reveal>

          <div className="steps">
            <Reveal>
              <div className="step">
                <span className="step-num">١</span>
                <h3>راسلنا على واتساب</h3>
                <p>
                  أرسل صورة منتجك ونبذة بسيطة عنه، واختر الباقة المناسبة — يستغرق الأمر
                  دقيقتين.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="step">
                <span className="step-num">٢</span>
                <h3>شاهد الكونسبت ووافق</h3>
                <p>
                  نرسل لك التوجه الفني والكونسبت لتوافق عليه قبل إكمال الدفع — لا
                  مفاجآت ولا مخاطرة.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="step">
                <span className="step-num">٣</span>
                <h3>استلم وانشر وبِع</h3>
                <p>
                  تستلم الحزمة كاملة خلال ٢٤–٤٨ ساعة، جاهزة للنشر المباشر على متجرك
                  وحساباتك.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ ٤. معرض الأعمال ═══════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">معرض الأعمال</span>
              <h2 className="section-title">
                هكذا يبدو منتجك <span className="gold-text">بلمستنا</span>
              </h2>
              <p className="section-sub">
                نماذج من مستوى الإخراج الذي نقدمه لمنتجات العطور والبخور والمسك.
              </p>
            </div>
          </Reveal>

          <div className="portfolio-grid">
            <Reveal>
              <figure className="portfolio-item" style={{ margin: 0 }}>
                <img
                  src="assets/portfolio/real-1.jpg"
                  alt="صورة احترافية لعطر شرقي بإضاءة ذهبية درامية على خلفية داكنة"
                  loading="lazy"
                />
                <figcaption>إخراج درامي فاخر — عود شرقي</figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <figure className="portfolio-item" style={{ margin: 0 }}>
                <img
                  src="assets/portfolio/real-2.jpg"
                  alt="عطر كريستالي على قاعدة رخامية محاط بأخشاب العود والورد"
                  loading="lazy"
                />
                <figcaption>بيئة رخامية دافئة — تشكيلة نهارية</figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <figure className="portfolio-item" style={{ margin: 0 }}>
                <img
                  src="assets/portfolio/real-3.jpg"
                  alt="زجاجة مسك داكنة بجانب حرير ذهبي وخيوط زعفران بإضاءة سينمائية"
                  loading="lazy"
                />
                <figcaption>حرير وزعفران — إخراج سينمائي</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ ٥. الباقات والأسعار ═══════ */}
      <section className="section section-alt" id="packages">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">الباقات والأسعار</span>
              <h2 className="section-title">
                اختر باقتك <span className="gold-text">واطلب الآن</span>
              </h2>
              <p className="section-sub">
                أسعار واضحة بالدولار، بلا رسوم خفية — وتشاهد الكونسبت وتوافق عليه قبل أن
                تُكمل الدفع.
              </p>
            </div>
          </Reveal>

          <div className="pricing-grid">
            {/* الباقة الأولى */}
            <Reveal>
              <div className="plan">
                <h3 className="plan-name">باقة المنتجين</h3>
                <p className="plan-scope">لمنتجين اثنين</p>
                <div className="plan-price">
                  <span className="amount gold-text">$100</span>
                </div>
                <p className="plan-fit">لمتجر يريد رفع مستوى منتجين أساسيين بسرعة.</p>
                <ul>
                  <li>
                    <CheckIcon />
                    <span><strong>٥ صور احترافية لكل منتج</strong> (١٠ صور)</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>وصف مبيعات</strong> احترافي لكل منتج</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>نص إعلاني بيعي</strong> لكل منتج</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>هاشتاجات مدروسة</strong> لكل منتج</span>
                  </li>
                </ul>
                <p className="plan-outcome">
                  <span>النتيجة:</span> منتجاك الأساسيان يظهران بمستوى فاخر يجعل الزائر
                  يثق ويشتري — بدل صور تُضعف قيمتهما.
                </p>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block">اطلب هذه الباقة</a>
              </div>
            </Reveal>

            {/* الباقة الثانية — الاحترافية والمميزة */}
            <Reveal>
              <div className="plan plan-featured">
                <span className="plan-badge">⭐ الباقة الاحترافية — أفضل قيمة وسعر</span>
                <h3 className="plan-name">باقة الإطلاق</h3>
                <p className="plan-scope">لخمسة (٥) منتجات</p>
                <div className="plan-price">
                  <span className="amount gold-text">$300</span>
                </div>
                <p className="plan-fit">
                  الخيار الأمثل والأكثر طلباً — محتوى متكامل لـ ٥ منتجات بإنتاج عالي الجودة.
                </p>
                <ul>
                  <li>
                    <CheckIcon />
                    <span><strong>٣ صور احترافية لكل منتج</strong> (١٥ صورة إجمالاً)</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>وصف احترافي بطبقات</strong> لكل منتج</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>نص إعلاني بيعي</strong> لكل منتج</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>هاشتاجات مدروسة</strong> لكل منتج</span>
                  </li>
                  <li className="plus">بالإضافة إلى:</li>
                  <li>
                    <CheckIcon />
                    <span>تسليم <strong>بأولوية مضمونة خلال ٤٨ ساعة</strong></span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>تعديلات غير محدودة</strong> طوال الشهر</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span><strong>دعم واتساب بأولوية</strong></span>
                  </li>
                </ul>
                <p className="plan-outcome plan-outcome-gold">
                  <span>النتيجة:</span> تشكيلة كاملة جاهزة للنشر تحوّل متجرك إلى واجهة
                  فاخرة تبيع طوال الشهر — محتوى شهر كامل يرفع ثقة عميلك ومبيعاتك دفعة واحدة.
                </p>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-block">
                  <WhatsAppIcon size={20} />
                  اطلب الباقة الاحترافية الآن
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <p className="pricing-note">
              💡 <strong>نصيحتنا الصادقة:</strong> «باقة الإطلاق» بـ <strong>$300</strong> هي
              أفضل خيار وسعر لمعظم المتاجر — ٥ منتجات بإنتاج عالي الجودة، مع أولوية تسليم
              وتعديلات غير محدودة. لا تتردد، خذ القرار الآن وابدأ مباشرة.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ ٦. الضمانات + الأسئلة ═══════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">اطلب وأنت مطمئن</span>
              <h2 className="section-title">
                ضمانات واضحة… <span className="gold-text">وصفر مخاطرة</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid-4">
            <Reveal>
              <div className="card guarantee">
                <div className="card-icon">📋</div>
                <h3>موافقة كاملة قبل التنفيذ</h3>
                <p>نتفق معك على التفاصيل والتوجه الفني قبل أن نبدأ أي عمل.</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card guarantee">
                <div className="card-icon">👁️</div>
                <h3>تشاهد قبل أن تدفع</h3>
                <p>تستعرض الكونسبت وتوافق عليه قبل إكمال الدفع — صفر مخاطرة.</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card guarantee">
                <div className="card-icon">📷</div>
                <h3>صور حقيقية محسّنة</h3>
                <p>منتجك الفعلي في بيئة احترافية — ما يظهر هو ما يستلمه عميلك.</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card guarantee">
                <div className="card-icon">🔄</div>
                <h3>تعديلات داخل الباقة</h3>
                <p>لكل باقة تعديلاتها المضمونة حتى تصل النتيجة إلى رضاك التام.</p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <h3 className="faq-title">أسئلة شائعة</h3>
            <div className="faq">
              <details className="faq-item">
                <summary>هل الصور لمنتجي الحقيقي؟</summary>
                <div className="faq-body">
                  نعم. نأخذ صورة منتجك الفعلية ونعيد إخراجها في بيئة احترافية بإضاءة
                  ومستوى استوديو. ما يظهر في الصورة هو نفس المنتج الذي سيستلمه عميلك —
                  فقط بأبهى صورة.
                </div>
              </details>
              <details className="faq-item">
                <summary>كم يستغرق التسليم؟</summary>
                <div className="faq-body">
                  باقة المنتج الواحد تُسلَّم خلال ٤٨–٧٢ ساعة. باقة الإطلاق تُسلَّم
                  بأولوية مضمونة خلال ٤٨ ساعة، والباقة الاحترافية تحظى بأولوية قصوى في
                  التنفيذ. نلتزم بالمواعيد المتفق عليها قبل بدء العمل.
                </div>
              </details>
              <details className="faq-item">
                <summary>لماذا تتخصصون في العطور فقط؟</summary>
                <div className="faq-body">
                  لأن بيع العطر عبر شاشة يتطلب مهارة خاصة: إيصال الفخامة والرائحة
                  والإحساس بالصورة والكلمة. تخصصنا في العطور والبخور والمسك يعني أننا
                  نفهم جمهورك وذوقه البصري ولغة البيع التي تحرّكه.
                </div>
              </details>
              <details className="faq-item">
                <summary>هل أشاهد العمل قبل الدفع؟</summary>
                <div className="faq-body">
                  نعم. تشاهد الكونسبت وتوافق عليه قبل أن تُكمل الدفع — صفر مخاطرة. ولا
                  نبدأ التنفيذ الكامل إلا بعد موافقتك الصريحة على التوجه الفني.
                </div>
              </details>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ ٧. CTA نهائي ═══════ */}
      <section className="final-cta">
        <div className="container">
          <Reveal>
            <h2>
              تشكيلتك القادمة تستحق أن تظهر <span className="gold-text">بأبهى صورة</span>
            </h2>
            <p>
              ابدأ الآن بـ«باقة الإطلاق» ($300) — ٥ منتجات بإنتاج احترافي عالي الجودة. راسلنا مباشرة، أرسل صور منتجاتك، وشاهد النتيجة قبل إكمال الدفع. لا تأخير — خذ القرار الآن.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <WhatsAppIcon />
              اطلب باقة الإطلاق عبر واتساب
            </a>
            <p className="hero-note">تحدث معنا مباشرة بلا وسيط — الرد خلال ساعات العمل.</p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ Footer ═══════ */}
      <footer>
        <div className="container">
          <div className="foot-brand">لمسة | Lamsa</div>
          <p style={{ margin: "0 0 4px" }}>نحوّل صورة ووصف منتج عطرك إلى آلة بيع.</p>
          <p style={{ margin: 0 }}>وكالة رقمية تعمل عن بُعد — جميع الحقوق محفوظة © لمسة</p>
        </div>
      </footer>

      {/* زر واتساب عائم */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="تواصل معنا عبر واتساب"
      >
        <WhatsAppIcon size={30} color="#ffffff" />
      </a>
    </div>
  );
}
