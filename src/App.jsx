import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import RootLayout from './components/Layout/RootLayout';
import PrivateRoute from './components/Auth/PrivateRoute';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import NeedVolunteer from './pages/NeedVolunteer/NeedVolunteer';
import AddPost from './pages/Posts/AddPost';
import ManagePosts from './pages/Posts/ManagePosts';
import PostDetails from './pages/Posts/PostDetails';
import UpdatePost from './pages/Posts/UpdatePost';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  theme: {
                    primary: 'green',
                    secondary: 'black',
                  },
                },
              }}
            />
            <Routes>
              <Route path="/" element={<RootLayout />}>
                <Route index element={<Home />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="need-volunteer" element={<NeedVolunteer />} />
                <Route path="post/:id" element={
                  <PrivateRoute>
                    <PostDetails />
                  </PrivateRoute>
                } />
                <Route path="add-post" element={
                  <PrivateRoute>
                    <AddPost />
                  </PrivateRoute>
                } />
                <Route path="manage-posts" element={
                  <PrivateRoute>
                    <ManagePosts />
                  </PrivateRoute>
                } />
                <Route path="update-post/:id" element={
                  <PrivateRoute>
                    <UpdatePost />
                  </PrivateRoute>
                } />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;