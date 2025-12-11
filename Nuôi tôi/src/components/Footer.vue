<template>
  <footer class="footer-container">
    <div class="footer-content">
      <p class="copyright">
        <i class="fas fa-copyright"></i>
        <span>{{ currentYear }}</span>
        <span class="author">{{ authorName }}</span>
        <span class="rights">All rights reserved.</span>
      </p>
    </div>
  </footer>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Footer',
  setup() {
    const currentYear = computed(() => new Date().getFullYear())
    const authorName = 'Duy Anh'

    return {
      currentYear,
      authorName
    }
  }
}
</script>

<style scoped>
.footer-container {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  margin: 40px auto 0;
  max-width: 900px;
  width: calc(100% - 40px);
}

.footer-content {
  text-align: center;
}

.copyright {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  font-weight: 500;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.copyright i {
  color: rgba(99, 102, 241, 0.9);
  font-size: 14px;
}

.copyright .author {
  font-weight: 600;
  color: rgba(99, 102, 241, 0.9);
}

.copyright .rights {
  color: rgba(255, 255, 255, 0.8);
}

@media (max-width: 768px) {
  .footer-container {
    padding: 15px;
    margin: 30px auto 0;
    width: calc(100% - 20px);
  }

  .copyright {
    font-size: 13px;
    flex-direction: column;
    gap: 4px;
  }
}
</style>

