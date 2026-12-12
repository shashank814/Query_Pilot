
import { BarChart3, Database, Sparkles } from "lucide-react";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-2xl">

        {/* Left Section */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-600 to-violet-800 p-12 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white/15 p-2 rounded-xl">
                <BarChart3 size={28} />
              </div>
              <h1 className="text-2xl font-bold">QueryPilot</h1>
            </div>

            <div className="mt-24">
              <h2 className="text-4xl font-bold leading-tight">
                Turn your data into meaningful insights.
              </h2>

              <p className="text-indigo-100 mt-5 text-lg leading-relaxed">
                Upload datasets, ask questions in natural language,
                and discover insights with AI-powered analysis.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Database size={20} />
              <span>Analyze your datasets easily</span>
            </div>

            <div className="flex items-center gap-3">
              <Sparkles size={20} />
              <span>Get intelligent AI-powered insights</span>
            </div>

            <p className="text-indigo-200 text-sm">
              Your data. Your questions. Clear insights.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14 min-h-[600px]">
          <div className="w-full max-w-md">

            <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
              <BarChart3 className="text-indigo-600" size={30} />
              <h1 className="text-2xl font-bold text-slate-900">
                QueryPilot
              </h1>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                {title}
              </h2>
              <p className="text-slate-500 mt-2">
                {subtitle}
              </p>
            </div>

            {children}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
