export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const todayISO = () => new Date().toISOString().slice(0, 10)
export const makeRef = (prefix) => prefix + Math.random().toString(36).slice(2, 8).toUpperCase()
export const formatNaira = (n) => '₦' + n.toLocaleString('en-NG')
