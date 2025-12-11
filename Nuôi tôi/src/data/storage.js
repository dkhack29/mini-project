import { sampleProfile, sampleReasons, samplePayment } from '../data/sampleData.js'

// ========================================
// LOCALSTORAGE UTILITIES
// ========================================

/**
 * Lưu dữ liệu profile vào localStorage
 */
export const saveProfileData = (data) => {
  localStorage.setItem('profileData', JSON.stringify(data))
}

/**
 * Lấy dữ liệu profile từ localStorage
 */
export const getProfileData = () => {
  const data = localStorage.getItem('profileData')
  return data ? JSON.parse(data) : null
}

/**
 * Lưu dữ liệu reasons vào localStorage
 */
export const saveReasonsData = (data) => {
  localStorage.setItem('reasonsData', JSON.stringify(data))
}

/**
 * Lấy dữ liệu reasons từ localStorage
 */
export const getReasonsData = () => {
  const data = localStorage.getItem('reasonsData')
  return data ? JSON.parse(data) : null
}

/**
 * Lưu dữ liệu payment vào localStorage
 */
export const savePaymentData = (data) => {
  localStorage.setItem('paymentData', JSON.stringify(data))
}

/**
 * Lấy dữ liệu payment từ localStorage
 */
export const getPaymentData = () => {
  const data = localStorage.getItem('paymentData')
  return data ? JSON.parse(data) : null
}

// ========================================
// SAMPLE DATA INITIALIZATION
// ========================================

/**
 * Khởi tạo dữ liệu mẫu vào localStorage
 * - Chỉ lưu nếu chưa có dữ liệu
 * - Luôn cập nhật payment data để đảm bảo thông tin mới nhất
 */
export const initSampleData = () => {
  // Lưu dữ liệu mẫu nếu chưa có
  if (!getProfileData()) {
    saveProfileData(sampleProfile)
  }
  
  if (!getReasonsData()) {
    saveReasonsData(sampleReasons)
  }

  // Luôn cập nhật dữ liệu payment mẫu để đảm bảo thông tin mới nhất
  // Cập nhật nếu chưa có hoặc nếu số tài khoản khác với mẫu
  const currentPayment = getPaymentData()
  if (!currentPayment || !currentPayment.accountNumber || currentPayment.accountNumber !== samplePayment.accountNumber) {
    savePaymentData(samplePayment)
  }

  return {
    profile: sampleProfile,
    reasons: sampleReasons,
    payment: samplePayment
  }
}

