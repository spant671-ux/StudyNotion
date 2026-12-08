import { FooterLink2 } from "../data/footer-links";

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-richblack-700 bg-richblack-800">
      <div className="mx-auto grid max-w-maxContent gap-8 px-4 py-12 sm:grid-cols-3">
        {FooterLink2.map((section) => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold text-richblack-50">
              {section.title}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-richblack-400">
              {section.links.map((item) => (
                <li key={`${section.title}-${item.link}`}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.link)}
                    className="cursor-pointer transition-colors hover:text-richblack-50"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
