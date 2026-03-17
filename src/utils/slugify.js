const { v4: uuidv4 } = require('uuid');

function generateSlug(title) {
  const slugBase = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace non-alphanumeric with hyphens
    .replace(/^-|-$/g, ''); // trim hyphens from ends
  const randomStr = uuidv4().split('-')[0]; // first 8 chars of a UUID
  return `${slugBase}-${randomStr}`;
}

module.exports = generateSlug;