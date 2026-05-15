export const authConfig = {
  clientId: process.env.AZURE_AD_CLIENT_ID || '',
  tenantId: process.env.AZURE_AD_TENANT_ID || '',
  clientSecret: process.env.AZURE_AD_CLIENT_SECRET || '',
  get authority() {
    return `https://login.microsoftonline.com/${this.tenantId}`
  },
}
