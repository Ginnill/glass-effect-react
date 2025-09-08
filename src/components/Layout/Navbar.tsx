import { NavLink } from "react-router";

const Navbar = () => {
    return (
        <nav className="fixed left-1/2 mt-6 -translate-x-1/2 flex justify-center">
            <ul className="flex gap-6 px-8 py-3 bg-white/70 backdrop-blur-md shadow-lg rounded-full border border-gray-300 mx-4 w-auto">
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? 'font-bold text-blue-600' : 'text-gray-700'
                        }
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive ? 'font-bold text-blue-600' : 'text-gray-700'
                        }
                    >
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? 'font-bold text-blue-600' : 'text-gray-700'
                        }
                    >
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;