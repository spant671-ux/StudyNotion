import { useState } from "react";
import { sidebarLinks } from "../data/dashboard-links";
import { ACCOUNT_TYPE } from "../utils/constants";

export default function DashboardPage({ pathname, onNavigate }) {
  const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);

  const visibleLinks = sidebarLinks.filter(
    (link) => !link.type || link.type === accountType
  );

  return (
    <section className="mx-auto max-w-maxContent px-4 py-12">
      <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-richblack-700 pb-4">
          <div>
            <h2 className="text-xl font-semibold text-richblack-5">Dashboard</h2>
            <p className="text-sm text-richblack-300">
              Select a role to view available dashboard sections
            </p>
          </div>

          <div className="flex gap-2 rounded-lg bg-richblack-900 p-1">
            {[ACCOUNT_TYPE.STUDENT, ACCOUNT_TYPE.INSTRUCTOR].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setAccountType(role)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  accountType === role
                    ? "bg-yellow-50 text-richblack-900"
                    : "text-richblack-200 hover:text-richblack-5"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.path)}
                className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors ${
                  isActive
                    ? "border-yellow-50 bg-yellow-900/30 text-yellow-50"
                    : "border-richblack-700 bg-richblack-900 text-richblack-100 hover:border-richblack-500"
                }`}
              >
                <div className="text-sm font-medium">{link.name}</div>
                <div className="mt-1 text-xs text-richblack-400">{link.path}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
