import { sampleProfile, sampleReasons, samplePayment } from '../data/sampleData.js'

export const saveProfileData = (data) => {
  localStorage.setItem('profileData', JSON.stringify(data))
}

export const getProfileData = () => {
  const data = localStorage.getItem('profileData')
  return data ? JSON.parse(data) : null
}

export const saveReasonsData = (data) => {
  localStorage.setItem('reasonsData', JSON.stringify(data))
}

export const getReasonsData = () => {
  const data = localStorage.getItem('reasonsData')
  return data ? JSON.parse(data) : null
}

export const savePaymentData = (data) => {
  localStorage.setItem('paymentData', JSON.stringify(data))
}

export const getPaymentData = () => {
  const data = localStorage.getItem('paymentData')
  return data ? JSON.parse(data) : null
}

export const initSampleData = () => {
  if (!getProfileData()) {
    saveProfileData(sampleProfile)
  }
  
  if (!getReasonsData()) {
    saveReasonsData(sampleReasons)
  }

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

