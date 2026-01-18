import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Home = () => {
  const { t } = useTranslation();
  return (
    <div>
      <LanguageSwitcher />
      <h1>{t("app.title")}</h1>
    </div>
  );
};

export default Home;
