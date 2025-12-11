<template>
  <nav class="nav-container">
    <div class="nav-links">
      <router-link to="/" class="nav-link" exact-active-class="active">
        <i class="fas fa-home"></i> Trang Chủ
      </router-link>
      <router-link to="/profile" class="nav-link" active-class="active">
        <i class="fas fa-user"></i> Về Tôi
      </router-link>
      <router-link to="/about-me" class="nav-link" active-class="active">
        <i class="fas fa-heart"></i> Lý Do
      </router-link>
      <router-link to="/cash" class="nav-link" active-class="active">
        <i class="fas fa-qrcode"></i> Chuyển Tiền
      </router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation'
}
</script>

<style scoped>
.nav-container {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  margin-bottom: 30px;
}

.nav-links {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  text-decoration: none;
  background: rgba(99, 102, 241, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: white;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px 0 rgba(99, 102, 241, 0.3);
}

.nav-link:hover,
.nav-link.active {
  transform: translateY(-2px);
  background: rgba(99, 102, 241, 0.6);
  box-shadow: 0 8px 24px 0 rgba(99, 102, 241, 0.4);
}

.nav-link i {
  font-size: 18px;
}

@media (max-width: 768px) {
  .nav-links {
    flex-direction: column;
  }
  .nav-link {
    width: 100%;
    justify-content: center;
  }
}
</style>

