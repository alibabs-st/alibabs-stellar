// Empty stub for @stellar/freighter-api when not available in browser
export const isConnected = async () => ({ isConnected: false })
export const requestAccess = async () => ({})
export const getAddress = async () => ({ address: '' })
export const getNetwork = async () => ({ network: 'TESTNET' })
