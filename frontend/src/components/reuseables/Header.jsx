import { Link } from "react-router-dom"
import { Search } from "lucide-react"

import { MenuIcon} from "lucide-react"
import { HelpCircleIcon } from "lucide-react"

const Header = () => {
  return (
    <div className=" w-[100%] mx-auto  bg-black fixed top-0 h-20 z-50">
      
      
      <header className=" flex w-[100%] text-white  py-6 px-8 justify-between   font-serif">
       <p className="text-2 ">CookBookPro</p>
       <div className="text-center mx-auto relative w-[50%]">
          <input
            type="text"
            placeholder="Search Recipes...."
            className="p-2 text-center rounded   mt-2 w-[100%] "
          />
          <Search className="cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"/>         </div>

        
        <ul className=" flex gap-10 justify-center">
            <li> <Link to= '/'>Home</Link> </li>
            <li><Link to= '/contact-us'>Contact</Link></li>
            <li><Link to= '/Login'>Login</Link></li>
            <li><Link to= '/register'>Register</Link></li>
            
        </ul>

               </header>

      
     
         </div>
  )
}

export default Header
