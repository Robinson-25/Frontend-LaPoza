import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children }) {

    return (

        <div className="flex h-screen overflow-hidden">

            <Sidebar />

            <div className="flex-1 overflow-y-auto bg-[#f8f9fc]">

                {children}

            </div>

        </div>

    );

}