import AuthProvider from "@/components/partials/provider/AuthProvider";
import Link from "next/link";

function ProfileLayout({ children }) {
  return (
    <AuthProvider>
      <div className="p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
  
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm divide-y divide-gray-100 sticky top-6">
            <Link 
              href="/profile" 
              className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors duration-200 group"
            >
              <span className="text-lg">👤</span>
              <span className="text-gray-700 group-hover:text-green-600 font-medium">پروفایل من</span>
            </Link>
            
            <Link 
              href="/profile/user-tour" 
              className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors duration-200 group"
            >
              <span className="text-lg">✈️</span>
              <span className="text-gray-700 group-hover:text-green-600 font-medium">تورهای من</span>
            </Link>
            
            <Link 
              href="/profile/transactions" 
              className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors duration-200 group"
            >
              <span className="text-lg">💳</span>
              <span className="text-gray-700 group-hover:text-green-600 font-medium">تراکنش ها</span>
            </Link>
          </div>
        </div>
        

        <main className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </AuthProvider>
  );
}

export default ProfileLayout;