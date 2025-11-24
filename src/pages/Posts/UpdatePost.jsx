import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import { useAuth } from '../../context/AuthContext';
import { axiosSecure } from '../../utils/axiosConfig';
import toast from 'react-hot-toast';
import { Calendar, Upload, ArrowLeft } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

const UpdatePost = () => {
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deadline, setDeadline] = useState(null);
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  useEffect(() => {
    document.title = 'Update Post - VolunteerHub';
    fetchPost();
  }, [id]);

  const categories = [
    'healthcare',
    'education', 
    'social service',
    'animal welfare',
    'environment',
    'other'
  ];

  const fetchPost = async () => {
    setLoading(true);
    try {
      const response = await axiosSecure.get(`/posts/${id}`);
      const post = response.data;

      // Check if user owns the post
      if (post.organizerEmail !== user.email) {
        toast.error('You are not authorized to edit this post');
        navigate('/manage-posts');
        return;
      }

      // Set form values
      setValue('thumbnail', post.thumbnail);
      setValue('title', post.title);
      setValue('description', post.description);
      setValue('category', post.category);
      setValue('location', post.location);
      setValue('volunteersNeeded', post.volunteersNeeded);
      setDeadline(new Date(post.deadline));

    } catch (error) {
      console.error('Error fetching post:', error);
      toast.error('Failed to load post');
      navigate('/manage-posts');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (!deadline) {
      toast.error('Please select a deadline');
      return;
    }

    setUpdating(true);
    try {
      const postData = {
        ...data,
        volunteersNeeded: parseInt(data.volunteersNeeded),
        deadline: deadline.toISOString(),
      };

      await axiosSecure.put(`/posts/${id}`, postData);
      toast.success('Post updated successfully!');
      navigate('/manage-posts');
    } catch (error) {
      console.error('Update post error:', error);
      toast.error('Failed to update post. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-10 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back
          </button>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Update Volunteer Opportunity
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Update your volunteer opportunity details
          </p>
        </motion.div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Thumbnail */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Thumbnail URL
              </label>
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  {...register('thumbnail', { 
                    required: 'Thumbnail URL is required',
                    pattern: {
                      value: /^https?:\/\/.+\..+/,
                      message: 'Please enter a valid URL'
                    }
                  })}
                  type="url"
                  className="input-field pl-10"
                />
              </div>
              {errors.thumbnail && (
                <p className="mt-1 text-sm text-red-600">{errors.thumbnail.message}</p>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Post Title
              </label>
              <input
                {...register('title', { 
                  required: 'Title is required',
                  minLength: {
                    value: 10,
                    message: 'Title must be at least 10 characters'
                  }
                })}
                type="text"
                className="input-field"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                {...register('description', { 
                  required: 'Description is required',
                  minLength: {
                    value: 50,
                    message: 'Description must be at least 50 characters'
                  }
                })}
                rows={4}
                className="input-field"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  {...register('category', { required: 'Category is required' })}
                  className="input-field"
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location
                </label>
                <input
                  {...register('location', { required: 'Location is required' })}
                  type="text"
                  className="input-field"
                />
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Volunteers Needed */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Volunteers Needed
                </label>
                <input
                  {...register('volunteersNeeded', { 
                    required: 'Number of volunteers is required',
                    min: {
                      value: 1,
                      message: 'At least 1 volunteer is required'
                    }
                  })}
                  type="number"
                  min="1"
                  className="input-field"
                />
                {errors.volunteersNeeded && (
                  <p className="mt-1 text-sm text-red-600">{errors.volunteersNeeded.message}</p>
                )}
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Deadline
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" size={20} />
                  <DatePicker
                    selected={deadline}
                    onChange={setDeadline}
                    minDate={new Date()}
                    dateFormat="MMMM d, yyyy"
                    className="input-field pl-10 w-full"
                  />
                </div>
                {!deadline && (
                  <p className="mt-1 text-sm text-red-600">Deadline is required</p>
                )}
              </div>
            </div>

            {/* Organizer Info (Read-only) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Organizer Name
                </label>
                <input
                  type="text"
                  value={user?.displayName || ''}
                  readOnly
                  className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Organizer Email
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  readOnly
                  className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
              <button
                type="button"
                onClick={() => navigate('/manage-posts')}
                className="btn-secondary mr-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating || !deadline}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updating ? 'Updating Post...' : 'Update Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdatePost;