import { useTranslation } from 'react-i18next'
import i18n from './i18n'

function App() {
  const { t } = useTranslation();

  const buttonClasses = 'px-4 py-2 rounded w-28 text-white font-semibold transition-colors duration-200';

  return (
    <>
      <h1 className='text-3xl font-bold mb-4'>{t("welcome")}</h1>
      <p className='mb-6'>{t("hello_user", {name: "Zin Htet"})}</p>

      <div className='flex gap-3'>
        <button className={`${buttonClasses} bg-blue-500 hover:bg-blue-600`} onClick={() => i18n.changeLanguage("en")}>English</button>
        <button className={`${buttonClasses} bg-blue-500 hover:bg-blue-600`} onClick={() => i18n.changeLanguage("my")}>မြန်မာ</button>
        <button className={`${buttonClasses} bg-blue-500 hover:bg-blue-600`} onClick={() => i18n.changeLanguage("de")}>Germany</button>
        <button className={`${buttonClasses} bg-blue-500 hover:bg-blue-600`} onClick={() => i18n.changeLanguage("fr")}>France</button>
      </div>
    </>
  );
}

export default App;
