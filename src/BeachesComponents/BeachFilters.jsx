import { useTranslation } from "react-i18next";
import { beachFilters } from "../data/filters.jsx";
import { filterCategory, getActiveBeachFilter } from "../redux/beachesSlice.js";
import { useDispatch, useSelector } from "react-redux";

const filters = [...beachFilters, { type: null, value: "ALL", label: "show all" }];


const BeachFilters = () => {

    const { t } = useTranslation();    

    const dispatch = useDispatch();
    const active = useSelector(getActiveBeachFilter);

    return(
        <div>
            <div className='header'>
                <h2>{t("all beaches")}</h2>
            </div> 
            
            <div className="beachesButtons">                

                {filters.map(({ type, value, label }) => (
                    <button
                        key={label}
                        type="button"
                        className="filteredBtn beachBtn"
                        aria-pressed={active.key === type && active.value === value}
                        onClick={() => dispatch(filterCategory({ key: type, value }))}
                    >
                        {t(label)}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default BeachFilters
