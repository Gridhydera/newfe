let currentIdentity = null
export function setAuthIdentity(user) {
  currentIdentity = user
    ? Object.freeze({ id: user.id, fullName: user.fullName, roleCode: user.roleCode })
    : null
  return currentIdentity
}
export function getAuthIdentity() {
  return currentIdentity
}
