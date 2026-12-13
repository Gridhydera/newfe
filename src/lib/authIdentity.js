let currentIdentity = null
export function setAuthIdentity(user) {
  currentIdentity = user
    ? Object.freeze({
        id: user.id,
        fullName: user.fullName,
        roleCode: user.roleCode,
        modulePermissions: Array.isArray(user.modulePermissions) ? user.modulePermissions : [],
      })
    : null
  return currentIdentity
}
export function getAuthIdentity() {
  return currentIdentity
}
