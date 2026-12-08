import logoLight from "../assets/Logo/Logo-Full-Light.png";
import { NavbarLinks } from "../data/navbar-links";

export default function Navbar({ pathname, onNavigate }) {
  return (
    <header className="border-b border-richblack-700 bg-richblack-800/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-maxContent items-center justify-between px-4">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="cursor-pointer focus:outline-none"
        >
          <img src={logoLight} alt="StudyNotion" className="h-8 w-auto" />
        </button>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {NavbarLinks.map((item) => {
              const targetPath = item.path ?? "/catalog";
              const isActive = pathname === targetPath;

              return (
                <li key={item.title}>
                  <button
                    type="button"
                    onClick={() => onNavigate(targetPath)}
                    className={`cursor-pointer transition-colors ${
                      isActive
                        ? "text-yellow-50"
                        : "text-richblack-25 hover:text-yellow-50"
                    }`}
                  >
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => onNavigate("/dashboard/my-profile")}
          className="cursor-pointer rounded-md border border-richblack-700 bg-richblack-900 px-3 py-1.5 text-sm text-richblack-100 transition-colors hover:border-richblack-500 hover:text-white"
        >
          Dashboard
        </button>
      </div>
    </header>
  );
}
