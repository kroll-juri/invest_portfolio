import {Link, Route, Routes} from "react-router-dom";
import {MainPageAsync} from "../pages/MainPage/MainPage.async";
import {PortfolioPageAsync} from "../pages/PortfolioPage/PortfolioPage.async";
import {Suspense, useContext} from "react";
import {useTheme} from "../theme/useTheme";
import {classNames} from "../helpers/classNames/classNames";


export const App = () => {

    const {theme, toggleTheme} = useTheme()

    return (
        <div className={classNames('app', {}, [theme])}>
            <button onClick={toggleTheme}>Toggle</button>
            <Link to={'/'}>Главная</Link>
            <Link to={'/portfolio'}>Портфель</Link>
            <Suspense fallback={null}>
                <Routes>
                    <Route path={'/'} element={<MainPageAsync/>}/>
                    <Route path={'/portfolio'} element={<PortfolioPageAsync/>}/>
                </Routes>
            </Suspense>
        </div>
    )
}
