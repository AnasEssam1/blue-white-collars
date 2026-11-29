"use client";

import React, { useState, useEffect } from "react";

type ModalKind = "worker" | "client" | "company" | null;
type WorkerMode = "manual" | "voice" | "cv";

export default function Home() {
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // حالة مودال العامل
  const [workerMode, setWorkerMode] = useState<WorkerMode>("manual");
  const [isRecording, setIsRecording] = useState(false);
  const [cvFileName, setCvFileName] = useState<string>("لسه ما اخترتش ملف");

  // حالة مودال طلب الخدمة (٣ خطوات)
  const [serviceStep, setServiceStep] = useState<1 | 2 | 3>(1);
  const [serviceType, setServiceType] = useState("");
  const [serviceArea, setServiceArea] = useState("");
  const [serviceDesc, setServiceDesc] = useState("");
  const [serviceDate, setServiceDate] = useState("أقرب وقت متاح");
  const [serviceTime, setServiceTime] = useState("أي وقت مناسب");
  const [serviceBudget, setServiceBudget] = useState("");

  const showToast = (message: string) => {
    setToastMsg(message);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const openModal = (kind: ModalKind) => {
    setModalKind(kind);
    setIsRecording(false);
    if (kind === "client") {
      setServiceStep(1);
    }
  };

  const closeModal = () => {
    setModalKind(null);
    setIsRecording(false);
  };

  useEffect(() => {
    document.body.style.overflow = modalKind ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalKind) closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalKind]);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="BWCR الصفحة الرئيسية">
          <span className="brand-mark">B</span>
          <span>BWCR</span>
        </a>
        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <a href="#how">إزاي بنساعدك</a>
          <a href="#services">الخدمات</a>
          <a href="#companies">للشركات</a>
        </nav>
        <button
          type="button"
          className="button button-small button-outline"
          onClick={() => openModal("worker")}
        >
          ابدأ بسهولة
        </button>
      </header>

      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot"></span> شغل وخدمات أقرب ليك
            </p>
            <h1>
              قولنا محتاج إيه،
              <br />
              <span>وهنسهّل عليك الخطوة الجاية.</span>
            </h1>
            <p className="hero-text">
              بتدور على شغل؟ محتاج فني أو مقدم خدمة؟ اختار اللي يناسبك وهنمشي
              معاك خطوة بخطوة، من غير كلام معقد.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => openModal("worker")}
              >
                بدور على شغل <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="button button-light"
                onClick={() => openModal("client")}
              >
                محتاج خدمة <span aria-hidden="true">←</span>
              </button>
            </div>
            <p className="helper">
              <span className="check">✓</span> تقدر تكمّل بياناتك بصوتك أو تكتبها
              بنفسك
            </p>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="sun"></div>
            <div className="float-card card-one">
              <span className="mini-icon mint">✓</span>
              <span>
                <b>خطوات واضحة</b>
                <small>سؤال واحد في كل مرة</small>
              </span>
            </div>
            <div className="worker-illustration">
              <div className="head"></div>
              <div className="body"></div>
              <div className="toolbox">✦</div>
            </div>
            <div className="float-card card-two">
              <span className="mini-icon peach">⌕</span>
              <span>
                <b>اختيارات قريبة</b>
                <small>حسب مهارتك ومكانك</small>
              </span>
            </div>
            <span className="spark spark-a">✳</span>
            <span className="spark spark-b">✦</span>
          </div>
        </section>

        <section className="paths wrap" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">اختار طريقك</p>
              <h2>هنبدأ منين؟</h2>
            </div>
            <p>كل طريق معمول عشان يوصلك للي محتاجه بأقل خطوات.</p>
          </div>
          <div className="path-grid">
            <article className="path-card work-card">
              <div className="path-icon blue-icon">
                <span>↗</span>
              </div>
              <span className="card-kicker">للعامل ومقدم الخدمة</span>
              <h3>بدور على شغل</h3>
              <p>
                اعمل ملف مهني بسيط، وضيف خبرتك وشغلك السابق، وخلي الفرص
                المناسبة تقدر تلاقيك.
              </p>
              <ul>
                <li>سجّل بصوتك أو ارفع CV</li>
                <li>ضيف صور وفيديوهات من شغلك</li>
              </ul>
              <button
                type="button"
                className="text-link"
                onClick={() => openModal("worker")}
              >
                ابدأ ملفك <span>←</span>
              </button>
            </article>

            <article className="path-card service-card">
              <div className="path-icon orange-icon">
                <span>⌕</span>
              </div>
              <span className="card-kicker">للبيت أو الشغل</span>
              <h3>محتاج حد يساعدني</h3>
              <p>
                احكي المشكلة أو اختار الخدمة، وحدد منطقتك والوقت المناسب.
                هنعرّفك على مقدمي خدمات مناسبين.
              </p>
              <ul>
                <li>اكتب أو سجّل وصف المشكلة</li>
                <li>قارن الخبرة والتقييمات</li>
              </ul>
              <button
                type="button"
                className="text-link"
                onClick={() => openModal("client")}
              >
                اطلب خدمة <span>←</span>
              </button>
            </article>

            <article className="path-card company-card" id="companies">
              <div className="path-icon green-icon">
                <span>▦</span>
              </div>
              <span className="card-kicker">للشركات وأصحاب الأعمال</span>
              <h3>بدور على عمالة</h3>
              <p>
                قريبًا: مساحة للشركات لنشر الوظائف والوصول للمرشحين وإدارة
                طلبات التوظيف.
              </p>
              <ul>
                <li>ملف شركة موثّق</li>
                <li>بحث وفرز المرشحين</li>
              </ul>
              <button
                type="button"
                className="text-link"
                onClick={() => openModal("company")}
              >
                اعرف أكتر <span>←</span>
              </button>
            </article>
          </div>
        </section>

        <section className="steps-band" id="how">
          <div className="wrap steps-content">
            <div>
              <p className="eyebrow">من أول خطوة لحد ما توصل</p>
              <h2>طريق بسيط وواضح</h2>
              <p>ولو وقفت في أي خطوة، تقدر ترجع وتكمّل وقت ما تحب.</p>
            </div>
            <div className="steps-row">
              <div className="step">
                <span>١</span>
                <b>اختار اللي محتاجه</b>
                <small>شغل أو خدمة</small>
              </div>
              <i>←</i>
              <div className="step">
                <span>٢</span>
                <b>احكي لنا ببساطة</b>
                <small>صوت أو كتابة</small>
              </div>
              <i>←</i>
              <div className="step">
                <span>٣</span>
                <b>راجع التفاصيل</b>
                <small>عدّل قبل التأكيد</small>
              </div>
              <i>←</i>
              <div className="step">
                <span>٤</span>
                <b>ابدأ التواصل</b>
                <small>مع الطرف المناسب</small>
              </div>
            </div>
          </div>
        </section>

        <section className="trust wrap">
          <div className="trust-mark">✓</div>
          <div>
            <h2>قرارك ومعلوماتك في إيدك</h2>
            <p>
              راجع ملفك قبل نشره، واختار إمتى تشارك بيانات التواصل. أي توثيق
              أو تقييم لازم يكون مفهوم وواضح.
            </p>
          </div>
          <button
            type="button"
            className="button button-outline"
            onClick={() => openModal("worker")}
          >
            جرّب النموذج
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <a className="brand" href="#home">
            <span className="brand-mark">B</span>
            <span>BWCR</span>
          </a>
          <p>
            تصوّر أولي للويب سايت — البيانات والوظائف المعروضة للتجربة فقط.
          </p>
          <span>© BWCR</span>
        </div>
      </footer>

      {modalKind && (
        <div
          className="modal-backdrop"
          id="modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              type="button"
              className="close-button"
              id="close-modal"
              aria-label="إغلاق"
              onClick={closeModal}
            >
              ×
            </button>

            {modalKind === "worker" && (
              <div>
                <p className="modal-eyebrow">ملفك المهني — خطوة خطوة</p>
                <h2 id="modal-title">تحب تبدأ إزاي؟</h2>
                <p className="modal-lead">
                  اختار الطريقة الأسهل ليك. تقدر تراجع وتعدّل كل حاجة قبل ما
                  تعتمد ملفك.
                </p>

                <div className="mode-grid">
                  <button
                    type="button"
                    className={`mode-button ${workerMode === "voice" ? "active" : ""}`}
                    onClick={() => setWorkerMode("voice")}
                  >
                    <span>🎙</span>
                    <span>
                      <b>أحكي بصوتي</b>
                      <small>المساعد يسألك سؤال سؤال</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`mode-button ${workerMode === "cv" ? "active" : ""}`}
                    onClick={() => setWorkerMode("cv")}
                  >
                    <span>📄</span>
                    <span>
                      <b>أرفع CV</b>
                      <small>نجهز البيانات للمراجعة</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`mode-button ${workerMode === "manual" ? "active" : ""}`}
                    onClick={() => setWorkerMode("manual")}
                  >
                    <span>✎</span>
                    <span>
                      <b>أكتب بنفسي</b>
                      <small>بيانات بسيطة وواضحة</small>
                    </span>
                  </button>
                </div>

                {workerMode === "voice" && (
                  <div className="upload-box">
                    <b>ابدأ حكايتك عن شغلك</b>
                    <p>
                      اتكلم براحتك: اسمك، مهنتك، خبرتك والمنطقة اللي بتشتغل
                      فيها.
                    </p>
                    <button
                      type="button"
                      className="button button-primary"
                      onClick={() => {
                        const next = !isRecording;
                        setIsRecording(next);
                        showToast(
                          next
                            ? "شكل تجريبي فقط — الصوت لا يُرسل أو يُحفظ"
                            : "تم إيقاف التسجيل التجريبي"
                        );
                      }}
                    >
                      {isRecording ? "■ إيقاف التسجيل" : "🎙 ابدأ تسجيل تجريبي"}
                    </button>
                    <p className="demo-note">
                      عرض تجريبي للواجهة فقط. التسجيل الصوتي الحقيقي يحتاج ربط
                      خدمة AI وموافقتك قبل أي حفظ.
                    </p>
                  </div>
                )}

                {workerMode === "cv" && (
                  <div className="upload-box">
                    <b>ارفع السيرة الذاتية</b>
                    <p>هنستخدمها لتجهيز بيانات الملف عشان تراجعها بنفسك.</p>
                    <input
                      id="cv-file"
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setCvFileName(
                          file ? `تم اختيار: ${file.name}` : "لسه ما اخترتش ملف"
                        );
                      }}
                    />
                    <p id="file-status">{cvFileName}</p>
                    <p className="demo-note">
                      رفع الملف هنا للتجربة فقط؛ استخراج البيانات الفعلي هيتضاف
                      مع تكامل AI.
                    </p>
                  </div>
                )}

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="worker-name">اسمك</label>
                    <input id="worker-name" placeholder="اكتب اسمك" />
                  </div>
                  <div className="field">
                    <label htmlFor="worker-job">مهنتك</label>
                    <select id="worker-job" defaultValue="">
                      <option value="">اختار مهنتك</option>
                      <option>سباك</option>
                      <option>كهربائي</option>
                      <option>فني تكييف</option>
                      <option>نجار</option>
                      <option>سائق</option>
                      <option>مهنة تانية</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="worker-area">منطقتك</label>
                    <input
                      id="worker-area"
                      placeholder="المحافظة أو المنطقة"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="worker-years">سنين الخبرة</label>
                    <select id="worker-years" defaultValue="اختار المدة">
                      <option>اختار المدة</option>
                      <option>لسه بادئ</option>
                      <option>أقل من ٣ سنين</option>
                      <option>٣ إلى ٧ سنين</option>
                      <option>أكتر من ٧ سنين</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="worker-about">
                    إيه نوع الشغل اللي بتعرف تعمله؟
                  </label>
                  <textarea
                    id="worker-about"
                    placeholder="مثال: تأسيس وصيانة سباكة الشقق وإصلاح التسريبات"
                  />
                </div>

                <div className="upload-box">
                  ضيف صور أو فيديوهات من شغلك السابق
                  <br />
                  <input type="file" accept="image/*,video/*" multiple />
                </div>

                <div className="modal-actions">
                  <span className="step-label">
                    المعلومات قابلة للتعديل قبل النشر
                  </span>
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() =>
                      showToast(
                        "النموذج تجريبي — الحفظ وربط قاعدة البيانات ضمن التطوير القادم"
                      )
                    }
                  >
                    معاينة ملفي
                  </button>
                </div>
              </div>
            )}

            {modalKind === "client" && (
              <div>
                {serviceStep === 1 && (
                  <>
                    <p className="modal-eyebrow">طلب خدمة — ١ من ٣</p>
                    <h2 id="modal-title">إيه المشكلة اللي محتاج تحلها؟</h2>
                    <p className="modal-lead">
                      اختار أقرب حاجة، وتقدر تشرحها بكلامك بعد كده.
                    </p>
                    <div className="progress">
                      <span style={{ width: "33%" }}></span>
                    </div>
                    <div className="form-row">
                      <div className="field">
                        <label htmlFor="service-type">نوع الخدمة</label>
                        <select
                          id="service-type"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                        >
                          <option value="">اختار خدمة</option>
                          <option>سباكة</option>
                          <option>كهرباء</option>
                          <option>تكييف</option>
                          <option>نجارة</option>
                          <option>تنظيف</option>
                          <option>نقل أثاث</option>
                          <option>حاجة تانية</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="service-area">المنطقة</label>
                        <input
                          id="service-area"
                          value={serviceArea}
                          onChange={(e) => setServiceArea(e.target.value)}
                          placeholder="مثال: مدينة نصر"
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="service-desc">احكي لنا إيه اللي حصل</label>
                      <textarea
                        id="service-desc"
                        value={serviceDesc}
                        onChange={(e) => setServiceDesc(e.target.value)}
                        placeholder="مثال: في تسريب تحت حوض المطبخ"
                      />
                    </div>
                    <button
                      type="button"
                      className="button button-light"
                      onClick={() =>
                        showToast(
                          "التسجيل الصوتي للطلب هيتضاف في الخطوة الجاية"
                        )
                      }
                    >
                      🎙 أو سجّل وصف المشكلة
                    </button>
                    <div className="modal-actions">
                      <span className="step-label">
                        تقدر ترجع تعدّل أي معلومة
                      </span>
                      <button
                        type="button"
                        className="button button-primary"
                        onClick={() => setServiceStep(2)}
                      >
                        كمّل <span>←</span>
                      </button>
                    </div>
                  </>
                )}

                {serviceStep === 2 && (
                  <>
                    <p className="modal-eyebrow">طلب خدمة — ٢ من ٣</p>
                    <h2 id="modal-title">إمتى تحب الخدمة؟</h2>
                    <p className="modal-lead">
                      اختار الوقت المناسب ليك، وممكن تضيف صورة توضّح المشكلة.
                    </p>
                    <div className="progress">
                      <span style={{ width: "66%" }}></span>
                    </div>
                    <div className="form-row">
                      <div className="field">
                        <label htmlFor="service-date">اليوم</label>
                        <select
                          id="service-date"
                          value={serviceDate}
                          onChange={(e) => setServiceDate(e.target.value)}
                        >
                          <option>أقرب وقت متاح</option>
                          <option>النهارده</option>
                          <option>بكرة</option>
                          <option>اختار يوم تاني</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="service-time">الوقت</label>
                        <select
                          id="service-time"
                          value={serviceTime}
                          onChange={(e) => setServiceTime(e.target.value)}
                        >
                          <option>أي وقت مناسب</option>
                          <option>الصبح</option>
                          <option>بعد الظهر</option>
                          <option>بالليل</option>
                        </select>
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="service-budget">
                        ميزانيتك التقريبية (اختياري)
                      </label>
                      <input
                        id="service-budget"
                        value={serviceBudget}
                        onChange={(e) => setServiceBudget(e.target.value)}
                        placeholder="مثال: من ٣٠٠ لـ ٥٠٠ جنيه"
                      />
                    </div>
                    <div className="upload-box">
                      صورة للمشكلة (اختياري)
                      <br />
                      <input id="service-photo" type="file" accept="image/*" multiple />
                    </div>
                    <div className="modal-actions">
                      <button
                        type="button"
                        className="button button-outline"
                        onClick={() => setServiceStep(1)}
                      >
                        رجوع
                      </button>
                      <button
                        type="button"
                        className="button button-primary"
                        onClick={() => setServiceStep(3)}
                      >
                        شوف الاختيارات <span>←</span>
                      </button>
                    </div>
                  </>
                )}

                {serviceStep === 3 && (
                  <>
                    <p className="modal-eyebrow">
                      اختيارات مناسبة — عرض تجريبي
                    </p>
                    <h2 id="modal-title">مقدمو خدمة قريبين منك</h2>
                    <p className="modal-lead">
                      البيانات دي أمثلة للواجهة فقط. المطابقة الحقيقية هتعتمد
                      على التخصص والمنطقة والتوافر.
                    </p>
                    <div className="progress">
                      <span style={{ width: "100%" }}></span>
                    </div>
                    <div className="result-grid">
                      <div className="provider-result">
                        <div>
                          <b>أحمد — {serviceType || "فني صيانة"}</b>
                          <small>
                            {serviceArea || "منطقتك"} · {serviceDate} ({serviceTime}) · خبرة ٧ سنين
                          </small>
                        </div>
                        <span className="badge">ملف مكتمل</span>
                      </div>
                      <div className="provider-result">
                        <div>
                          <b>محمود — مقدم خدمة</b>
                          <small>
                            {serviceArea || "منطقتك"} · خبرة ٤ سنين · تقييمات عملاء
                          </small>
                        </div>
                        <span className="badge">قريب منك</span>
                      </div>
                    </div>
                    <p className="demo-note">
                      قبل تأكيد الطلب، هتشوف تفاصيل العمل والسعر المتوقع وطريقة
                      التواصل بوضوح.
                    </p>
                    <div className="modal-actions">
                      <button
                        type="button"
                        className="button button-outline"
                        onClick={() => setServiceStep(2)}
                      >
                        رجوع
                      </button>
                      <button
                        type="button"
                        className="button button-primary"
                        onClick={() => {
                          showToast("تم تسجيل طلب الخدمة التجريبي بنجاح");
                          closeModal();
                        }}
                      >
                        تأكيد الطلب التجريبي
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {modalKind === "company" && (
              <div>
                <p className="modal-eyebrow">للشركات وأصحاب الأعمال</p>
                <h2 id="modal-title">مساحة التوظيف والعمالة قريبًا</h2>
                <p className="modal-lead">
                  بنجهز تجربة للشركات للوصول للعمال والفنيين الموثّقين حسب
                  المهارة والمنطقة بسهولة.
                </p>
                <div className="field">
                  <label htmlFor="company-email">بريد إلكتروني للتواصل المبكر (اختياري)</label>
                  <input id="company-email" type="email" placeholder="hr@company.com" />
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={closeModal}
                  >
                    إغلاق
                  </button>
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => {
                      showToast("تم تسجيل اهتمامك — هنحدّثك عند إطلاق بوابة الشركات");
                      closeModal();
                    }}
                  >
                    إبلاغني عند الإطلاق
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      <div
        className={`toast ${toastMsg ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg ?? ""}
      </div>
    </>
  );
}