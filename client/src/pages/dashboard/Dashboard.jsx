import {
  Database,
  MessageSquare,
  FileSpreadsheet,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Link } from "react-router";
import DashboardLayout from "../../components/layout/DashboardLayout";

const Dashboard = () => {
  const features = [
    {
      title: "Upload Dataset",
      description: "Upload CSV, Excel, or PDF files to get started.",
      icon: FileSpreadsheet,
      path: "/datasets",
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Explore Datasets",
      description: "View and manage your uploaded datasets.",
      icon: Database,
      path: "/datasets",
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Ask Questions",
      description: "Ask questions about your data using natural language.",
      icon: MessageSquare,
      path: "/analysis",
      color: "bg-green-50 text-green-600"
    }
  ];

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Welcome Section */}
        <section>
          <div className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-indigo-100">
                <Sparkles size={18} />
                <span className="text-sm font-medium">
                  AI-Powered Data Analysis
                </span>
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl">
                Welcome to QueryPilot
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                Upload your datasets, ask questions in plain English,
                and discover meaningful insights from your data.
              </p>
            </div>

            <Link
              to="/datasets"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Feature Cards */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Get Started
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Choose what you want to do with your data.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  key={feature.title}
                  to={feature.path}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                >
                  <div className={`mb-5 inline-flex rounded-xl p-3 ${feature.color}`}>
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Open
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Getting Started Info */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900">
            How QueryPilot Works
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <span className="text-sm font-bold text-indigo-600">
                STEP 01
              </span>
              <h3 className="mt-2 font-semibold text-gray-800">
                Upload your data
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Upload CSV, Excel, or PDF datasets.
              </p>
            </div>

            <div>
              <span className="text-sm font-bold text-indigo-600">
                STEP 02
              </span>
              <h3 className="mt-2 font-semibold text-gray-800">
                Ask questions
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Use normal language to explore your data.
              </p>
            </div>

            <div>
              <span className="text-sm font-bold text-indigo-600">
                STEP 03
              </span>
              <h3 className="mt-2 font-semibold text-gray-800">
                Get insights
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Receive calculated answers, tables, and charts.
              </p>
            </div>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;