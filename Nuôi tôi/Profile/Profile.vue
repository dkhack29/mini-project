<template>
  <div class="container">
    <Navigation />
    <div class="form-card">
      <div class="form-header">
        <i class="fas fa-user-circle"></i>
        <h2>Về Tôi</h2>
      </div>
      <div v-if="profileData" class="profile-display">
        <div class="profile-layout">
          <div class="profile-image-section" v-if="showImage">
            <div class="image-container">
              <img :src="aboutMeImage" alt="About Me" class="about-me-image" @error="handleImageError($event)" @load="imageLoaded = true">
            </div>
          </div>
          <div class="info-section-wrapper">
            <div class="info-section">
          <div class="info-item" v-if="profileData.name">
            <label><i class="fas fa-signature"></i> Tên của tôi</label>
            <p>{{ profileData.name }}</p>
          </div>
          <div class="info-item" v-if="profileData.age">
            <label><i class="fas fa-birthday-cake"></i> Tuổi</label>
            <p>{{ profileData.age }}</p>
          </div>
          <div class="info-item">
            <label><i class="fas fa-address-book"></i> Liên hệ tôi</label>
            <div class="contact-links">
              <a href="https://www.facebook.com/duy.anh.395013" target="_blank" rel="noopener noreferrer" class="contact-link facebook-link">
                <i class="fab fa-facebook"></i>
                <span>Facebook</span>
              </a>
            </div>
          </div>
          <div class="info-item" v-if="profileData.address">
            <label><i class="fas fa-map-marker-alt"></i> Địa chỉ</label>
            <p>{{ profileData.address }}</p>
          </div>
          <div class="info-item" v-if="profileData.job">
            <label><i class="fas fa-briefcase"></i> Nghề nghiệp</label>
            <p>{{ profileData.job }}</p>
          </div>
          <div class="info-item" v-if="profileData.education">
            <label><i class="fas fa-graduation-cap"></i> Học vấn</label>
            <p>{{ profileData.education }}</p>
          </div>
          <div class="info-item" v-if="profileData.hobbies">
            <label><i class="fas fa-heart"></i> Sở thích</label>
            <p>{{ profileData.hobbies }}</p>
          </div>
          <div class="info-item" v-if="profileData.skills && profileData.skills.length > 0">
            <label><i class="fas fa-tools"></i> Kỹ năng</label>
            <div class="skills-list">
              <span v-for="(skill, index) in profileData.skills" :key="index" class="skill-tag">
                {{ skill }}
              </span>
            </div>
          </div>
          <div class="info-item" v-if="profileData.financialStatus">
            <label><i class="fas fa-wallet"></i> Tình trạng tài chính</label>
            <p class="bio-text">{{ profileData.financialStatus }}</p>
          </div>
          <div class="info-item" v-if="profileData.bio">
            <label><i class="fas fa-info-circle"></i> Giới thiệu về bản thân</label>
            <p class="bio-text">{{ profileData.bio }}</p>
          </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="no-data">
        <p><i class="fas fa-info-circle"></i> Chưa có dữ liệu profile</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import Navigation from '../src/components/Navigation.vue'
import { getProfileData, initSampleData } from '../src/data/storage.js'

export default {
  name: 'Profile',
  components: {
    Navigation
  },
  setup() {
    const profileData = ref(null)
    const aboutMeImage = ref('/about-me.jpg')
    const showImage = ref(true)
    const imageLoaded = ref(false)

    const handleImageError = (event) => {
      // Nếu .jpg không tìm thấy, thử .png
      if (event.target.src && event.target.src.includes('about-me.jpg')) {
        event.target.src = '/about-me.png'
        aboutMeImage.value = '/about-me.png'
      } else if (event.target.src && event.target.src.includes('about-me.png')) {
        // Nếu cả 2 đều không tìm thấy, ẩn phần ảnh
        showImage.value = false
      }
    }

    const loadData = () => {
      let saved = getProfileData()
      // Nếu chưa có dữ liệu, khởi tạo dữ liệu mẫu
      if (!saved) {
        initSampleData()
        saved = getProfileData()
      }
      if (saved) {
        profileData.value = saved
      }
    }

    onMounted(() => {
      loadData()
    })

    return {
      profileData,
      aboutMeImage,
      handleImageError,
      showImage,
      imageLoaded
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 1200px !important;
}

.profile-display {
  padding: 20px 0;
}

.profile-layout {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 30px;
  align-items: start;
}

.profile-image-section {
  grid-column: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.image-container {
  width: 100%;
  max-width: 350px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 15px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}

.about-me-image {
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
  object-fit: cover;
}

.info-section-wrapper {
  grid-column: 2;
  width: 100%;
  min-width: 0;
}

.info-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.info-item {
  width: 100%;
  padding: 20px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-left: 4px solid rgba(99, 102, 241, 0.6);
  box-shadow: 0 4px 16px 0 rgba(31, 38, 135, 0.2);
  box-sizing: border-box;
}

.info-item label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 10px;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.info-item label i {
  font-size: 16px;
  color: rgba(99, 102, 241, 0.9);
}

.info-item p {
  color: rgba(255, 255, 255, 0.95);
  font-size: 16px;
  line-height: 1.6;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.bio-text {
  white-space: pre-wrap;
  line-height: 1.8;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}

.skill-tag {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(99, 102, 241, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: white;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 4px 16px 0 rgba(99, 102, 241, 0.3);
}

.skill-tag:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
  transition: all 0.2s ease;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.95);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px 0 rgba(31, 38, 135, 0.15);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.contact-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px 0 rgba(31, 38, 135, 0.25);
}

.contact-link.facebook-link {
  background: rgba(24, 119, 242, 0.3);
  border-color: rgba(24, 119, 242, 0.4);
}

.contact-link.facebook-link:hover {
  background: rgba(24, 119, 242, 0.4);
  border-color: rgba(24, 119, 242, 0.5);
  box-shadow: 0 4px 12px 0 rgba(24, 119, 242, 0.3);
}

.contact-link i {
  font-size: 18px;
}

.contact-link.facebook-link i {
  color: #1877f2;
}

.no-data {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary);
}

.no-data i {
  font-size: 48px;
  margin-bottom: 15px;
  display: block;
  color: var(--primary-light);
}

.no-data p {
  font-size: 18px;
}

@media (max-width: 968px) {
  .profile-layout {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
    gap: 25px;
  }
  
  .profile-image-section {
    grid-column: 1;
    grid-row: 1;
    width: 100%;
  }
  
  .info-section-wrapper {
    grid-column: 1;
    grid-row: 2;
    width: 100%;
  }
  
  .image-container {
    max-width: 100%;
  }
  
  .info-section {
    width: 100%;
  }
}
</style>

