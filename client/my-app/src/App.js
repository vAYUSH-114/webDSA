import React from 'react';
import Navbar from './navbar/navbar.js';
import LoginSignin from './pages/loginSignin.js';
import Dashboard from './pages/dashboard.js';
import SortingView from './pages/sortingView.js';
import GraphsView from './pages/graphsView.js';
import TreesView from './pages/treesView.js';
import { Routes, Route } from 'react-router-dom';
import RenderContent from './pages/renderContent.js';
import Ide from './pages/Ide.js';
import ProtectedRoute from './middleware/authenticate.js';
import { RenderSheet } from './pages/chainSheet.js';
import { OtpComponent } from './componenets/otp.js';
import EditProfile from './pages/editProfile.js';
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<LoginSignin />} />
        <Route path="/register" element={<LoginSignin />} />
        <Route path="/register/otp" element={<OtpComponent />} />
        <Route path="/sorting" element={<SortingView />} />
        <Route path="/graphs" element={<GraphsView />} />
        <Route path="/trees" element={<TreesView />} />
        <Route path="/learn" element={<RenderContent />} />
        <Route path="/ide" element={<ProtectedRoute><Ide /></ProtectedRoute>} />
        <Route path="/chainSheet" element={<ProtectedRoute><RenderSheet /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
      </Routes>
    </>
  );
}
