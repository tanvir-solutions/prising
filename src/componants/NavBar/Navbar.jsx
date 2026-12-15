import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "./link";

const navData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = navData.map((route) => <Link route={route}></Link>);
  return (
    <nav className="flex flex-wrap sm:flex-nowrap  justify-between gap-4 sm:gap-10 p-4">
      <span className="flex z-999" onClick={() => setOpen(!open)}>
         <ul className={`sm:hidden absolute border-2 rounded-[15px] bg-gray-400 duration-1000 ${open ? 'top-10' : '-top-60'} p-3 m-auto`}>
          {links}
        </ul>
      
        {open ? (
          <X className="sm:hidden"></X>
        ) : (
          <Menu className="sm:hidden"></Menu>
        )}
       

        <h1 className="mr-4">
          
          My Navbar
              </h1>
        
      </span>
      <ul className="md:flex gap-10 hidden">
        {links}

      </ul>

      {/* <ul className="flex gap-10">
        {navData.map((route) => (
          <li>
            <a href={route.path}>{route.name}</a>
          </li>
        ))}
      </ul> */}

      {/* <ul className="flex gap-10">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
        
      </ul> */}

      <button>
        <a href="/login">Sign In</a>
      </button>
    </nav>
  );
};

export default Navbar;
