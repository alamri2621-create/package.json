
const permissions = Object.freeze({

  Admin: Object.freeze([
    "add",
    "search",
    "statistics",
    "edit",
    "delete",
    "pdf",
    "users",
    "backup",
    "logs"
  ]),

  Supervisor: Object.freeze([
    "add",
    "search",
    "statistics",
    "edit",
    "pdf"
  ]),

  Employee: Object.freeze([
    "add",
    "search",
    "statistics"
  ])

});

function getPermissions(role) {

  if (!Object.prototype.hasOwnProperty.call(
    permissions, role
  )) {
    return [];
  }

  return [...permissions[role]];
}

module.exports = { getPermissions };
