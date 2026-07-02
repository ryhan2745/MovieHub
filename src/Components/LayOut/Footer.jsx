'use client'
import { useTheme } from "../Context/ThemeContext"
const Footer = () => {
    let {theme,setTheme,changeTheme} = useTheme()
    return<>
        <div className={`py-5 border border-top bg-${theme}  ${theme === "light" ? "border-secondary" : "border-white"} bottom-0 text-center`}>
            <h4 className={`${theme === "light" ? "text-black" : "text-white"}`}>movies</h4>
        </div>
    </>
}
export default Footer