import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProjectList } from '../pages/ProjectList';
import { NewProject } from '../pages/NewProject';
import App from '../App';

export const AppRouter: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/projects" replace />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/new" element={<NewProject />} />
            <Route path="/projects/:id" element={<App />} />
            <Route path="*" element={<Navigate to="/projects" replace />} />
        </Routes>
    );
};
