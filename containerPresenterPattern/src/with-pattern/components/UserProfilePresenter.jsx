import React, { useState,useEffect } from "react";
import LoadingSpinner from "./common/LoadingSpinner";
import ErrorMessage from "./common/ErrorMessage";
import ProfileHeader from "./ProfileHeader";
import PostList from "./PostList";

const UserProfilePresenter = ({
  user,
  posts,
  loading,
  error,
  onUpdateUser,
  onRetry,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [formError, setFormError] = useState(null);

  // Initialize form data when user changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio,
      });
    }
  }, [user]);

  const handleSaveProfile = async () => {
    const result = await onUpdateUser(formData);
    if (result.success) {
      setIsEditing(false);
      setFormError(null);
    }
  };

  const handleCancleEdit = () => {
    setIsEditing(false);

    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio,
      });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if(formError) setFormError(null);
  };

//   const handleUpdateUser = async (updatedUserData) => {};

  if (loading) {
    return <LoadingSpinner message="loading user profile.." />;
  }
  if (error) {
    return (
      <ErrorMessage
        title="Oops! Something went wrong"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  return (
    <>
      <ProfileHeader
        user={user}
        isEditing={isEditing}
        formData={formData}
        formError={formError}
        onStartEdit={() => setIsEditing(true)}
        onInputChange={handleInputChange}
        onCancleEdit={handleCancleEdit}
        onSaveProfile={handleSaveProfile}
        // onUpdateUser={handleUpdateUser}
      />
      <PostList posts={posts} />
    </>
  );
};

export default UserProfilePresenter;
