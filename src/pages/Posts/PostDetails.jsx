import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { axiosPublic, axiosSecure } from '../../utils/axiosConfig';
import toast from 'react-hot-toast';
import { Calendar, MapPin, Users, User, ArrowLeft, Clock } from 'lucide-react';

const PostDetails = () => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [volunteerLoading, setVolunteerLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'Post Details - VolunteerHub';
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const response = await axiosPublic.get(`/posts/${id}`);
      setPost(response.data);
      document.title = `${response.data.title} - VolunteerHub`;
    } catch (error) {
      console.error('Error fetching post:', error);
      toast.error('Failed to load post details');
      navigate('/need-volunteer');
    } finally {
      setLoading(false);
    }
  };

  const handleVolunteer = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to volunteer');
      navigate('/login');
      return;
    }

    if (post.volunteersNeeded <= 0) {
      toast.error('No more volunteers needed for this opportunity');
      return;
    }

    setVolunteerLoading(true);
    try {
      await axiosSecure.post('/volunteers', {
        postId: id,
        suggestion: suggestion
      });
      
      toast.success('Volunteer request submitted successfully!');
      setShowVolunteerModal(false);
      setSuggestion('');
      // Refresh post data to update volunteers needed count
      fetchPost();
    } catch (error) {
      console.error('Volunteer error:', error);
      if (error.response?.status === 400) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to submit volunteer request');
      }
    } finally {
      setVolunteerLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="h-64 bg-gray-300 rounded mb-6"></div>
              <div className="space-y-4">
                <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Post Not Found
          </h1>
          <button
            onClick={() => navigate('/need-volunteer')}
            className="btn-primary"
          >
            Back to Opportunities
          </button>
        </div>
      </div>
    );
  }

  const isExpired = new Date(post.deadline) < new Date();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
        >
          {/* Post Image */}
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover"
          />

          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 font-medium">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {post.location}
                  </span>
                  <span className="inline-flex items-center">
                    <Users size={16} className="mr-1" />
                    {post.volunteersNeeded} volunteers needed
                  </span>
                </div>
              </div>
            </div>

            {/* Deadline Alert */}
            {isExpired ? (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <Clock className="text-red-400 mr-2" size={20} />
                  <span className="text-red-800 dark:text-red-200 font-medium">
                    This opportunity has expired
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <Calendar className="text-yellow-600 mr-2" size={20} />
                  <span className="text-yellow-800 dark:text-yellow-200">
                    Apply before: {new Date(post.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                About this Opportunity
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                {post.description}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <Users className="mr-2" size={20} />
                  Volunteer Requirements
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {post.volunteersNeeded} volunteer{post.volunteersNeeded !== 1 ? 's' : ''} needed
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <Calendar className="mr-2" size={20} />
                  Deadline
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {new Date(post.deadline).toLocaleDateString()}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <MapPin className="mr-2" size={20} />
                  Location
                </h3>
                <p className="text-gray-700 dark:text-gray-300">{post.location}</p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <User className="mr-2" size={20} />
                  Organizer
                </h3>
                <p className="text-gray-700 dark:text-gray-300">{post.organizerName}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{post.organizerEmail}</p>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-center">
              {isExpired ? (
                <button
                  disabled
                  className="btn-primary opacity-50 cursor-not-allowed"
                >
                  Opportunity Expired
                </button>
              ) : post.volunteersNeeded <= 0 ? (
                <button
                  disabled
                  className="btn-primary opacity-50 cursor-not-allowed"
                >
                  No More Volunteers Needed
                </button>
              ) : (
                <button
                  onClick={() => setShowVolunteerModal(true)}
                  className="btn-primary text-lg px-8 py-3"
                >
                  Be a Volunteer
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Volunteer Modal */}
      {showVolunteerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Volunteer Application
              </h2>
              
              <form onSubmit={handleVolunteer} className="space-y-4">
                {/* Read-only fields */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Opportunity Title
                  </label>
                  <input
                    type="text"
                    value={post.title}
                    readOnly
                    className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={user?.displayName || ''}
                    readOnly
                    className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    readOnly
                    className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Suggestions or Comments (Optional)
                  </label>
                  <textarea
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    rows={3}
                    placeholder="Any suggestions or additional information you'd like to share..."
                    className="input-field"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowVolunteerModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={volunteerLoading}
                    className="btn-primary disabled:opacity-50"
                  >
                    {volunteerLoading ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PostDetails;