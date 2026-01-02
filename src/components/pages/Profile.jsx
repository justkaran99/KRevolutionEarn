import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { Camera, Image, Mail, Smartphone, User } from 'lucide-react';
import { toast } from 'react-toastify';

const Profile = () => {
  const { currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState({
    Username: "",
    Profile: "",
    Name: "",
    Email: "",
    Mobile: ""
  });

  const [formData, setFormData] = useState({
    Profile: '',
    Name: ''
  });

  useEffect(() => {
    if (profile.Name) {
      setFormData({
        Profile: profile.Profile || '',
        Name: profile.Name || ''
      });
    }
  }, [profile]);

  useEffect(() => {
    if (currentUser?.TMDID) {
      fetchData(currentUser.TMDID);
    }
  }, [currentUser]);

  const fetchData = async (TMDID) => {
    try {
      const result = await authService.Dashboard({ TMDID });
      if (result.status && result.DashboardCards?.length > 0) {
        setProfile(result.ProfileDetail[0]);
      }
    } catch (error) {
      console.error('Dashboard error:', error);
    }
    finally {
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imgElement = document.getElementById('ImgProfileImage');
        if (imgElement) {
          imgElement.src = e.target.result;
        }
      };
      reader.readAsDataURL(file);
      setFormData(prev => ({
        ...prev,
        Profile: file.name 
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser?.TMDID) return;
    setIsLoading(true);
    try {
      const result = await authService.updateProfile({
        TMDID: currentUser.TMDID,
        Name: formData.Name,
        Email: profile.Email,
        Mobile: profile.Mobile,
        Profile: formData.Profile
      });

      console.log('Update profile result:', result);

      if (result.status) {
        setProfile(prev => ({
          ...prev,
          Name: formData.Name,
          Profile: formData.Profile
        }));

        toast.success('Profile updated successfully!');

      } else {
        toast.error(result.message || 'Failed to update profile.');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('Failed to update profile.');
    }
    finally{
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      Profile: profile.Profile || '',
      Name: profile.Name || ''
    });

    const imgElement = document.getElementById('ImgProfileImage');
    if (imgElement && profile.Profile) {
      imgElement.src = "src\\assets\\img\\logo.png";
    }
  };

  return (
    <>
    {(isLoading) && (
        <div className="loader-overlay">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      <div className="page-header">
        <div className="row align-items-center">
          <div className="col d-flex justify-content-between">
            <h2 className="page-title">
              Profile
            </h2>
          </div>
        </div>
      </div>

      <div className="profile-card-container">
        <form onSubmit={handleSubmit}>
          <div className="profile-card">
            <div className="profile-image-section">
              <div className="profile-image-container">
                <img
                  src="src\\assets\\img\\logo.png"
                  id="ImgProfileImage"
                  className="profile-image"
                  alt="Profile"
                />
                <label htmlFor="ProfileImage" className="image-upload-button">
                  <Camera />
                </label>
                <input
                  type="file"
                  id="ProfileImage"
                  className="file-input"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
              <span className="image-label">
                Profile Image <span className="required">*</span>
              </span>
            </div>

            <div className="profile-form">
              <div className="form-group">
                <label>Name <span className="required">*</span></label>
                <div className="input-group">
                  <span className="input-group-text">
                    <User className='input-icon' />
                  </span>
                  <input
                    type="text"
                    name="Name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.Name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Username <span className="required">*</span></label>
                <div className="input-group">
                  <span className="input-group-text">
                    <User className='input-icon' />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    disabled
                    placeholder="Enter your username"
                    value={profile.Username}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Mobile</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <Smartphone className='input-icon' />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter mobile number"
                    value={profile.Mobile}
                    disabled
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <Mail className='input-icon' />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    value={profile.Email}
                    placeholder="Enter email address"
                    disabled
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-success me-2"
                  id="btnsubmit"
                >
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  id="btncancel"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Profile;