import i18n from "i18next";

export function LanguageSwitcher() {
  const changeLang = (
    lang: "en" | "vi"
  ) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => changeLang("en")}
      >
        EN
      </button>
      <button
        onClick={() => changeLang("vi")}
      >
        VI
      </button>
    </div>
  );
}
