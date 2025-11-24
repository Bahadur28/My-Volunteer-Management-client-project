import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { axiosSecure } from '../../utils/axiosConfig';
import toast from 'react-hot-toast';
import { Edit, Trash2, Users, FileText, Plus } from 'lucide-react';

const ManagePosts = () => {
  const [myPosts, setMyPosts] = useState([]);
  const [myVolunteerRequests, setMyVolunteerRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('myPosts');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'Manage Posts - VolunteerHub';
    fetchMyData();
  }, []);

  const fetchMyData = async () => {
    setLoading(true);
    try {
      const [postsResponse, requestsResponse] = await Promise.all([
        axiosSecure.get('/posts/user/my-posts'),
        axiosSecure.get('/volunteers/my-requests')
      ]);
      
      setMyPosts(postsResponse.data);
      setMyVolunteerRequests(requestsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    try {
      await axiosSecure.delete(`/posts/${postId}`);
      toast.success('Post deleted successfully');
      setMyPosts(myPosts.filter(post => post._id !== postId));
    } catch (error) {
      console.error('Delete post error:', error);
      toast.error('Failed to delete post');
    }
  };

  const handleCancelRequest = async (requestId) => {
    if (!window.confirm('Are you sure you want to cancel this volunteer request?')) {
      return;
    }

    try {
      await axiosSecure.delete(`/volunteers/${requestId}`);
      toast.success('Volunteer request cancelled');
      setMyVolunteerRequests(myVolunteerRequests.filter(req => req._id !== requestId));
    } catch (error) {
      console.error('Cancel request error:', error);
      toast.error('Failed to cancel request');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Manage My Activities
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage your volunteer posts and applications
              </p>
            </div>
            <Link
              to="/add-post"
              className="btn-primary flex items-center"
            >
              <Plus size={20} className="mr-2" />
              Add New Post
            </Link>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('myPosts')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'myPosts'
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <FileText size={20} className="mr-2" />
                My Volunteer Posts ({myPosts.length})
              </button>
              <button
                onClick={() => setActiveTab('myRequests')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'myRequests'
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <Users size={20} className="mr-2" />
                My Volunteer Requests ({myVolunteerRequests.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* My Posts Tab */}
            {activeTab === 'myPosts' && (
              <div>
                {myPosts.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText size={64} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No posts yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Create your first volunteer opportunity post to get started.
                    </p>
                    <Link to="/add-post" className="btn-primary">
                      Create Your First Post
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Post
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Category
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Volunteers Needed
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Deadline
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {myPosts.map((post) => (
                          <tr key={post._id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="py-4 px-4">
                              <div className="flex items-center">
                                <img
                                  src={post.thumbnail}
                                  alt={post.title}
                                  className="w-12 h-12 rounded-lg object-cover mr-4"
                                />
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">
                                    {post.title}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {post.location}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                                {post.category}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {post.volunteersNeeded}
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {new Date(post.deadline).toLocaleDateString()}
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex space-x-2">
                                <Link
                                  to={`/update-post/${post._id}`}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg dark:hover:bg-blue-900"
                                >
                                  <Edit size={16} />
                                </Link>
                                <button
                                  onClick={() => handleDeletePost(post._id)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg dark:hover:bg-red-900"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* My Volunteer Requests Tab */}
            {activeTab === 'myRequests' && (
              <div>
                {myVolunteerRequests.length === 0 ? (
                  <div className="text-center py-12">
                    <Users size={64} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No volunteer requests yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      You haven't applied for any volunteer opportunities yet.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Opportunity
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Organizer
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Status
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Applied Date
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {myVolunteerRequests.map((request) => (
                          <tr key={request._id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="py-4 px-4">
                              <div className="flex items-center">
                                <img
                                  src={request.thumbnail}
                                  alt={request.title}
                                  className="w-12 h-12 rounded-lg object-cover mr-4"
                                />
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">
                                    {request.title}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {request.category}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-gray-900 dark:text-white">
                                {request.organizerName}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                {request.organizerEmail}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                request.status === 'approved' 
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  : request.status === 'rejected'
                                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                              }`}>
                                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {new Date(request.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-4 px-4">
                              <button
                                onClick={() => handleCancelRequest(request._id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg dark:hover:bg-red-900"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagePosts;