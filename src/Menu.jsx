import { useTranslation } from 'react-i18next';
import menuButton from './assets/burger-menu.png'
import closeButton from './assets/close-menu.png'

const Menu = ({ menuOpen, openMenu, closeMenu }) => {

    const {i18n, t} = useTranslation();
    const activeLanguage = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  
    return(
        <div className='headLine'>
            <div className="mobileMenuBtn">
                {!menuOpen ? (
                    <button onClick={openMenu} className="menuBtn">
                        <img src={menuButton} alt="burger button" />
                    </button>
                    ) : (
                    <button onClick={closeMenu} className="menuBtn">
                        <img src={closeButton} alt="close button" />
                    </button>
                )}
            </div>

            <div className='heading'>
                <h1>{t("local guide")}</h1>
            </div>
        
            <div className='langContainer'>
                {['en', 'fr', 'es'].map(lang => (
                    <button
                        key={lang}
                        type='button'
                        className='langBtn'
                        aria-pressed={activeLanguage === lang}
                        onClick={() => i18n.changeLanguage(lang)}
                    >
                        {lang.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>      
    )
}

export default Menu;
