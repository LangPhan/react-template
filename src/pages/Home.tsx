import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { useUser } from "../hooks/useUser";

const Home = () => {
  const { t } = useTranslation();

  const { data, error, isLoading } =
    useUser();
  console.log(data?.firstName);
  console.log(error);

  return (
    <div>
      <LanguageSwitcher />
      <h1>{t("app.title")}</h1>
      {!isLoading && (
        <h2>{`Welcome ${data?.firstName}`}</h2>
      )}
      <Link to={"/about"}>About</Link>
    </div>
  );
};

export default Home;
