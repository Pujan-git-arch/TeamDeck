import {Routes, Route, Navigate} from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import Tasks from "../pages/Tasks";
import Users from "../pages/Users";
import Activity from "../pages/Activity";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<DashboardLayout />}>
                <Route index element={< Navigate to = "dashboard" replace />} />    
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="projects" element={<Projects />} />
                <Route path="tasks" element={<Tasks />} />
                <Route path="users" element={<Users />} />
                <Route path="activity" element={<Activity />} />
            </Route>
        </Routes>
    )
}