type Props = {
  locale: "vi" | "lo";
};

export default function LanguagePage({ locale }: Props) {
  const isVietnamese = locale === "vi";

  return (
    <main
      lang={locale}
      className={isVietnamese ? "page vi" : "page lo"}
    >
      <header className="navbar">
        <h2>THAI NGUYEN TOURISM</h2>

        <div className="language">
          <a href="/vi">Tiếng Việt</a>
          <a href="/lo">ພາສາລາວ</a>
        </div>
      </header>

      <section className="content">
        <p className="tag">
          {isVietnamese ? "DU LỊCH THÁI NGUYÊN" : "ທ່ອງທ່ຽວໄທງວຽນ"}
        </p>

        <h1>
          {isVietnamese
            ? "Khám phá du lịch Thái Nguyên"
            : "ຄົ້ນພົບການທ່ອງທ່ຽວໄທງວຽນ"}
        </h1>

        <p className="description">
          {isVietnamese
            ? "Thái Nguyên là vùng đất có thiên nhiên tươi đẹp, văn hóa đặc sắc và những đồi chè xanh mát. Hãy cùng khám phá những điểm đến thú vị tại đây."
            : "ໄທງວຽນເປັນດິນແດນທີ່ມີທຳມະຊາດສວຍງາມ ມີວັດທະນະທຳທີ່ໂດດເດັ່ນ ແລະ ມີສວນຊາຂຽວງາມ. ມາຮ່ວມຄົ້ນພົບສະຖານທີ່ທ່ອງທ່ຽວທີ່ໜ້າສົນໃຈໄປນຳກັນ."}
        </p>

        <a
          className="button"
          href={isVietnamese ? "/lo" : "/vi"}
        >
          {isVietnamese
            ? "Chuyển sang tiếng Lào"
            : "ປ່ຽນເປັນພາສາຫວຽດ"}
        </a>
      </section>
    </main>
  );
}