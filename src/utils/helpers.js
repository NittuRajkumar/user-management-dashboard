export const formatLabel = (label) => label.replace(/([A-Z])/g, ' $1').trim();

export const getSortIndicator = (field, sortConfig) => {
  if (sortConfig.field !== field) return 'none';
  return sortConfig.direction === 'asc' ? 'asc' : 'desc';
};

export const buildInputId = (field) => `input-${field}`;
